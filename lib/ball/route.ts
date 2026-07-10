import { NextResponse } from "next/server";
import { generateVerdict } from "@/lib/ball/pipeline";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const verdict = await generateVerdict(body.artifact);

    return NextResponse.json({
      success: true,
      verdict,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Consultation failed.",
      },
      { status: 500 }
    );
  }
}
