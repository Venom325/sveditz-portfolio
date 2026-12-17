import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date");
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return NextResponse.json({ error: "A valid date is required." }, { status: 400 });
  const url = process.env.BOOKING_SCRIPT_URL;
  const token = process.env.BOOKING_API_TOKEN;
  if (!url || !token) return NextResponse.json({ error: "Booking is not configured yet." }, { status: 503 });
  try {
    const response = await fetch(`${url}?action=availability&date=${encodeURIComponent(date)}&token=${encodeURIComponent(token)}`, { cache: "no-store", redirect: "follow" });
    const data = await response.json();
    return NextResponse.json(data, { status: response.ok ? 200 : 502, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Could not reach the booking calendar. Please try again." }, { status: 502 });
  }
}
