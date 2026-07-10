import { openai } from "@/lib/providers/openai";
import { BALL_SYSTEM_PROMPT } from "./prompt";

export async function generateVerdict(artifact: string) {
  const completion = await openai.responses.create({
    model: "gpt-5-mini",
    input: [
      {
        role: "system",
        content: BALL_SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: artifact,
      },
    ],
  });

  return completion.output_text;
}