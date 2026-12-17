import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const scriptUrl = process.env.BOOKING_SCRIPT_URL;
  const token = process.env.API_TOKEN;

  if (!scriptUrl || !token) {
    return NextResponse.json(
      { success: false, error: "Lead capture is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ success: false, error: "Invalid name." }, { status: 400 });
    }
    if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Invalid email." }, { status: 400 });
    }
    if (!/^\+?[0-9\s().-]{7,20}$/.test(phone)) {
      return NextResponse.json({ success: false, error: "Invalid phone number." }, { status: 400 });
    }

    const upstream = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      cache: "no-store",
      body: JSON.stringify({
        token,
        name,
        email,
        phone,
        projectType: "Discovery Call Inquiry",
      }),
    });

    const data = await upstream.json();

    if (!upstream.ok || !data.success) {
      console.error("Apps Script lead capture rejected:", data.error || upstream.status);
      return NextResponse.json(
        { success: false, error: data.error || "Could not save lead." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      duplicate: Boolean(data.duplicate),
    });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json(
      { success: false, error: "Could not save your details. Please try again." },
      { status: 502 }
    );
  }
}
