import { NextResponse } from "next/server";

import { generateVerdict } from "@/lib/ball/pipeline";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Keep supporting "artifact" temporarily so older tests still work.
    const message = body.message ?? body.artifact;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "A message is required.",
        },
        { status: 400 }
      );
    }

    const result = await generateVerdict(
      message.trim(),
      body.previousResponseId
    );

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Consultation failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Consultation failed.",
      },
      { status: 500 }
    );
  }
}

