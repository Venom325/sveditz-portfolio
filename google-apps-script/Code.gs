/**
 * SVEDITZ native booking backend.
 * Deploy as a Web App: Execute as Me; Who has access: Anyone.
 * Enable the Advanced Google service "Google Calendar API" (Calendar v3)
 * in Apps Script Services before deploying, then set BOOKING_API_TOKEN
 * in Project Settings > Script properties.
 */
const CONFIG = {
  TIME_ZONE: 'Asia/Kolkata',
  CALENDAR_ID: 'primary',
  SHEET_ID: '1KinXi2a4pzuE4j5TAL2YbECIDV8aYxUKTEAZmWHR0-M',
  SHEET_NAME: 'Leads',
  OWNER_EMAIL: 'editstudiowork@gmail.com',
  DURATION_MINUTES: 15,
  DAYS_AHEAD: 21,
  HOURS: {
    0: [['07:00', '22:00']], // Sunday
    1: [['07:00', '22:00']], // Monday
    2: [['13:30', '22:00']], // Tuesday
    3: [['07:00', '22:00']], // Wednesday
    4: [['13:30', '22:00']], // Thursday
    5: [['07:00', '22:00']], // Friday
    6: [['13:30', '22:00']]  // Saturday
  }
};

function doGet(e) {
  try {
    authorize_(e.parameter.token);
    if (e.parameter.action !== 'availability') return json_({ error: 'Unknown action.' });
    return json_(getAvailability_(String(e.parameter.date || '')));
  } catch (err) {
    return json_({ error: err.message || 'Request failed.' });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const body = JSON.parse((e.postData && e.postData.contents) || '{}');
    authorize_(body.token);
    if (body.action !== 'book') throw new Error('Unknown action.');
    if (!lock.tryLock(15000)) throw new Error('The calendar is busy. Please try again.');
    return json_(createBooking_(body));
  } catch (err) {
    const message = err.message || 'Booking failed.';
    return json_({ success: false, conflict: /no longer available|already booked/i.test(message), error: message });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function authorize_(token) {
  const expected = PropertiesService.getScriptProperties().getProperty('BOOKING_API_TOKEN');
  if (!expected || !token || token !== expected) throw new Error('Unauthorized.');
}

function getAvailability_(dateText) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) throw new Error('Invalid date.');
  const day = Utilities.parseDate(dateText, CONFIG.TIME_ZONE, 'yyyy-MM-dd');
  if (Utilities.formatDate(day, CONFIG.TIME_ZONE, 'yyyy-MM-dd') !== dateText) throw new Error('Invalid date.');
  const weekday = Number(Utilities.formatDate(day, CONFIG.TIME_ZONE, 'u')) % 7; // Sunday = 0
  const windows = CONFIG.HOURS[weekday] || [];
  const dayStart = atTime_(dateText, '00:00');
  const dayEnd = atTime_(dateText, '23:59');
  const events = CalendarApp.getDefaultCalendar().getEvents(dayStart, dayEnd);
  const busy = events.map(ev => [ev.getStartTime().getTime(), ev.getEndTime().getTime()]);
  const now = Date.now();
  const slots = [];
  windows.forEach(window => {
    let cursor = atTime_(dateText, window[0]);
    const end = atTime_(dateText, window[1]);
    while (cursor.getTime() + CONFIG.DURATION_MINUTES * 60000 <= end.getTime()) {
      const slotEnd = cursor.getTime() + CONFIG.DURATION_MINUTES * 60000;
      const overlaps = busy.some(([s, e]) => cursor.getTime() < e && slotEnd > s);
      if (!overlaps && cursor.getTime() > now + 30 * 60000) {
        const startText = Utilities.formatDate(cursor, CONFIG.TIME_ZONE, "yyyy-MM-dd'T'HH:mm:ss");
        slots.push({ start: startText, label: Utilities.formatDate(cursor, CONFIG.TIME_ZONE, 'h:mm a') });
      }
      cursor = new Date(cursor.getTime() + CONFIG.DURATION_MINUTES * 60000);
    }
  });
  return { date: dateText, slots: slots };
}

function createBooking_(body) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const startText = String(body.start || '').trim();
  if (name.length < 2 || name.length > 80) throw new Error('Enter a valid name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) throw new Error('Enter a valid email.');
  if (!/^[+\d()\s.-]{7,20}$/.test(phone)) throw new Error('Enter a valid WhatsApp number.');
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00$/.test(startText)) throw new Error('Invalid selected time.');
  const dateText = startText.slice(0, 10);
  const offered = getAvailability_(dateText).slots.some(slot => slot.start === startText);
  if (!offered) throw new Error('That time is no longer available. Please choose another slot.');

  const start = Utilities.parseDate(startText, CONFIG.TIME_ZONE, "yyyy-MM-dd'T'HH:mm:ss");
  const end = new Date(start.getTime() + CONFIG.DURATION_MINUTES * 60000);
  const requestId = Utilities.getUuid();
  const resource = {
    summary: 'SVEDITZ — Free 15-Minute Discovery Call',
    description: 'Discovery call booked through the SVEDITZ website.\nName: ' + name + '\nWhatsApp: ' + phone,
    start: { dateTime: start.toISOString(), timeZone: CONFIG.TIME_ZONE },
    end: { dateTime: end.toISOString(), timeZone: CONFIG.TIME_ZONE },
    attendees: [{ email: email, displayName: name }],
    conferenceData: { createRequest: { requestId: requestId, conferenceSolutionKey: { type: 'hangoutsMeet' } } },
    guestsCanInviteOthers: false,
    guestsCanModify: false,
    guestsCanSeeGuests: false
  };
  // Calendar API insert performs the final write after the lock-protected availability check.
  const event = Calendar.Events.insert(resource, CONFIG.CALENDAR_ID, { conferenceDataVersion: 1, sendUpdates: 'all' });
  const meetLink = event.hangoutLink || (event.conferenceData && event.conferenceData.entryPoints || []).filter(x => x.entryPointType === 'video').map(x => x.uri)[0] || '';
  const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) throw new Error('The configured leads sheet tab was not found.');
  const when = Utilities.formatDate(start, CONFIG.TIME_ZONE, 'dd MMM yyyy, h:mm a') + ' IST';
  const safe = value => "'" + String(value).replace(/[\r\n]/g, ' ').replace(/^([=+@-])/, "'$1");
  sheet.appendRow([new Date(), safe(name), safe(phone), safe(email), '15-Minute Discovery Call', 'Website booking | ' + when + (meetLink ? ' | ' + meetLink : '')]);

  const meetHtml = meetLink ? '<p><a href="' + meetLink + '">Join Google Meet</a></p>' : '<p>The calendar invitation contains the meeting details.</p>';
  MailApp.sendEmail({ to: email, subject: 'Your SVEDITZ discovery call is confirmed', htmlBody: '<p>Hi ' + escapeHtml_(name) + ',</p><p>Your free 15-minute discovery call is confirmed for <strong>' + when + '</strong>.</p>' + meetHtml + '<p>— SVEDITZ</p>' });
  MailApp.sendEmail({ to: CONFIG.OWNER_EMAIL, subject: 'New SVEDITZ discovery call — ' + name, htmlBody: '<p><strong>' + escapeHtml_(name) + '</strong> booked a discovery call.</p><p>' + when + '<br>Email: ' + escapeHtml_(email) + '<br>WhatsApp: ' + escapeHtml_(phone) + '</p>' + meetHtml });
  return { success: true, meetLink: meetLink, eventLink: event.htmlLink || '' };
}

function atTime_(dateText, timeText) {
  return Utilities.parseDate(dateText + ' ' + timeText, CONFIG.TIME_ZONE, 'yyyy-MM-dd HH:mm');
}
function escapeHtml_(value) {
  return String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
