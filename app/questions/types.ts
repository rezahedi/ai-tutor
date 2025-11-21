import { z } from "zod";

export const questionSchema = z.object({
  question: z
    .string()
    .describe(
      "A question to ask the user to answer it, ex: 'Hey, you seem really burnt out, Is there any way I could help?'"
    ),
  note: z
    .string()
    .describe(
      "Explanation to users how to answer the question. ex: 'Make a remark about your current state.'"
    ),
  hints: z
    .string()
    .describe(
      "Hints to help users answer the question, ex: 'I could really use ___; ex. some me time; a break tomorrow; an afternoon to unwind'"
    ),
});
