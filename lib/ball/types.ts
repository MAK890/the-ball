import { z } from "zod";

export const BallOutputSchema = z.object({
  mode: z.enum(["snap", "counter", "take", "analysis", "verdict"]),
  answer: z.string().min(1),
});

export type BallOutput = z.infer<typeof BallOutputSchema>;

export interface BallResult {
  responseId: string;
  output: BallOutput;
}