import { NextResponse } from "next/server";
import { z } from "zod";

import { generateBallResponse } from "@/lib/ball/pipeline";

export const runtime = "nodejs";

const RequestSchema = z.object({
  message: z.string().trim().min(1).max(4_000),
  previousResponseId: z.string().min(1).optional(),
});

export async function POST(request: Request) {
  try {
    const json: unknown = await request.json();
    const parsed = RequestSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid message is required.",
        },
        { status: 400 }
      );
    }

    const result = await generateBallResponse(
      parsed.data.message,
      parsed.data.previousResponseId
    );

    // Explicit fields prevent accidental string spreading.
    return NextResponse.json({
      success: true,
      responseId: result.responseId,
      output: result.output,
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