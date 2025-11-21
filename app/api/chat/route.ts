import {
  gateway,
  streamText,
  UIMessage,
  convertToModelMessages,
  tool,
} from "ai";
import { z } from "zod";

const PHRASEBOOK = [
  "Remember how I supported you when you started your own business?",
  "I promise to be more involved on weekends.",
  "I could really use your support right now.",
  "If that's asking a lot, I understand. But I'd really love to make it work.",
  "I really appreciate you trying to make it work.",
];

export async function POST(req: Request) {
  const reqJson = await req.json();
  console.log(reqJson);
  const { messages }: { messages: UIMessage[] } = reqJson;

  const result = streamText({
    model: gateway("openai/gpt-4.1-mini"),
    experimental_telemetry: { isEnabled: true },
    messages: convertToModelMessages(messages),
    system:
      "You are an English tutor playing a role on 'Situational Practice: Product Launch Week - You are on a tight project deadline and desperately need help. A coworker approaches you.' Open-ended Practice, Practice asking for personal favors. Use Phrase book: " +
      JSON.stringify(PHRASEBOOK),
    tools: {
      quiz: tool({
        description: "Ask a question and get a response",
        inputSchema: z.object({
          question: z.string().describe("The question to ask"),
          answerOptions: z.array(z.string()).describe("The answer options"),
          answer: z
            .number()
            .describe("Index of the correct answer from the answerOptions"),
        }),
        // execute: async ({ question, answerOptions, answer }) => {
        //   console.log("execute:", question, answerOptions, answer);
        //   return {
        //     question,
        //     answerOptions,
        //     answer,
        //   };
        // },
      }),
    },
  });

  return result.toUIMessageStreamResponse();
}
