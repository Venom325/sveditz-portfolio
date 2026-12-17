import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const scriptUrl = process.env.BOOKING_SCRIPT_URL;
  const token = process.env.API_TOKEN;

  if (!scriptUrl || !token) {
    return NextResponse.json(
      { error: "Lead capture is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        { error: "Invalid name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
      return NextResponse.json(
        { error: "Invalid email." },
        { status: 400 }
      );
    }

    if (!/^\+?[0-9\s().-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Invalid phone number." },
        { status: 400 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      redirect: "follow",
      body: JSON.stringify({
        token,
        name,
        email,
        phone,
        projectType: "Discovery Call Inquiry",
      }),
      cache: "no-store",
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || "Could not save lead.");
    }

    return NextResponse.json({
      success: true,
      duplicate: Boolean(data.duplicate),
    });

  } catch (error) {
    console.error("Lead capture error:", error);

    return NextResponse.json(
      { error: "Could not save your details." },
      { status: 502 }
    );
  }
}