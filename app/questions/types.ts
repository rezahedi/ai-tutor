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
      "Explanation to users how to answer the question using the phrase book. ex: 'Make a remark about your current state.'"
    ),
  hints: z
    .string()
    .describe(
      "Hints to help users answer the question, suggest a start point to users, following few sentence compilation, follow example format: 'I could really use ___; ex. some me time; a break tomorrow; an afternoon to unwind'"
    ),
});

export const feedbackSchema = z.object({
  feedback: z
    .string()
    .describe(
      "Feedback on the user's answer, ex: 'Great job! You could also say: I could really use some me time.'"
    ),
  score: z
    .number()
    .describe("A score from 0 to 100 evaluating the user's answer, ex: 85"),
});

export type QuestionType = z.infer<typeof questionSchema>;
export type FeedbackType = z.infer<typeof feedbackSchema>;

export type QuestionAnswerType = Partial<QuestionType> & {
  showHints: boolean;
  answer: string | null;
  feedback: string | null;
  score: number | null;
};
