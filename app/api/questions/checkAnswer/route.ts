import { feedbackSchema } from "@/app/questions/types";
import { convertToModelMessages, gateway, generateObject } from "ai";

const LEVEL = "intermediate B2";
const PHRASEBOOK = [
  "Remember how I supported you when you started your own business?",
  "I promise to be more involved on weekends.",
  "I could really use your support right now.",
  "If that's asking a lot, I understand. But I'd really love to make it work.",
  "I really appreciate you trying to make it work.",
];
const TOPIC =
  "Situational Practice: Product Launch Week - You are on a tight project deadline and desperately need help. A coworker approaches you.";

export async function POST(req: Request) {
  const { question, answer } = await req.json();

  const result = await generateObject({
    model: gateway("openai/gpt-4.1-mini"),
    experimental_telemetry: { isEnabled: true },
    messages: [
      {
        role: "assistant",
        content: question,
      },
      {
        role: "user",
        content: answer,
      },
    ],
    system: `You are an English tutor playing a role on '${TOPIC}' Open-ended Practice, asked a personal favors from the user and user's level is '${LEVEL}'. Used Phrase book: ${JSON.stringify(PHRASEBOOK)}. Evaluate the user's answer and if really needed provide short feedback on how to improve it otherwise just provide positive feedback.`,
    schema: feedbackSchema,
  });

  return result.toJsonResponse();
}
