import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const url = process.env.BOOKING_SCRIPT_URL;
  const token = process.env.BOOKING_API_TOKEN;
  if (!url || !token) return NextResponse.json({ error: "Booking is not configured yet." }, { status: 503 });
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const start = String(body.start || "").trim();
    if (name.length < 2 || name.length > 80) return NextResponse.json({ error: "Enter a valid name." }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (phone.length < 7 || phone.length > 20 || !/^[+\d()\s.-]+$/.test(phone)) return NextResponse.json({ error: "Enter a valid WhatsApp number." }, { status: 400 });
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00$/.test(start)) return NextResponse.json({ error: "Choose a valid available time." }, { status: 400 });
    const response = await fetch(url, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "book", token, name, email, phone, start }) });
    const data = await response.json();
    return NextResponse.json(data, { status: response.ok && data.success ? 200 : data.conflict ? 409 : 400 });
  } catch {
    return NextResponse.json({ error: "Booking could not be completed. Please try again." }, { status: 502 });
  }
}
