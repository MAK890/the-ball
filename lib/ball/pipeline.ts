import { zodTextFormat } from "openai/helpers/zod";

import { openai } from "@/lib/providers/openai";
import { BALL_SYSTEM_PROMPT } from "./prompt";
import {
  BallOutputSchema,
  type BallResult,
} from "./types";

export async function generateBallResponse(
  message: string,
  previousResponseId?: string
): Promise<BallResult> {
  const response = await openai.responses.parse({
    model: "gpt-5-mini",
    instructions: BALL_SYSTEM_PROMPT,
    input: message,
    store: true,

    ...(previousResponseId
      ? { previous_response_id: previousResponseId }
      : {}),

    text: {
      format: zodTextFormat(
        BallOutputSchema,
        "ball_output"
      ),
    },
  });

  if (!response.output_parsed) {
    throw new Error("The Ball returned no readable response.");
  }

  return {
    responseId: response.id,
    output: response.output_parsed,
  };
}