import { NextRequest, NextResponse } from "next/server";

interface ApplicationPayload {
  fullName: string;
  email: string;
  experience: string;
  role?: string;
  motivation: string;
  linkedin?: string;
}

function validatePayload(body: unknown): body is ApplicationPayload {
  if (!body || typeof body !== "object") return false;
  const data = body as Record<string, unknown>;
  return (
    typeof data.fullName === "string" &&
    data.fullName.trim().length > 0 &&
    typeof data.email === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) &&
    typeof data.experience === "string" &&
    data.experience.length > 0 &&
    typeof data.motivation === "string" &&
    data.motivation.trim().length >= 20
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!validatePayload(body)) {
      return NextResponse.json(
        { error: "Invalid application data. Please check all required fields." },
        { status: 400 }
      );
    }

    console.log("[YPMC Application]", {
      timestamp: new Date().toISOString(),
      fullName: body.fullName,
      email: body.email,
      experience: body.experience,
      role: body.role || "Not provided",
      motivation: body.motivation,
      linkedin: body.linkedin || "Not provided",
    });

    return NextResponse.json(
      { message: "Application submitted successfully" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process application" },
      { status: 500 }
    );
  }
}
