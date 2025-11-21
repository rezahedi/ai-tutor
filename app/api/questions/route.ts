import { questionSchema } from "@/app/questions/types";
import { gateway, generateObject } from "ai";
import { z } from "zod";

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
  const context = await req.json();

  const result = await generateObject({
    model: gateway("openai/gpt-4.1-mini"),
    experimental_telemetry: { isEnabled: true },
    // messages: convertToModelMessages(messages),
    system: `You are an English tutor playing a role on '${TOPIC}' Open-ended Practice, asking for personal favors from the user and user's level is '${LEVEL}', question shouldn't be longer than 10 words. Use Phrase book: ${JSON.stringify(PHRASEBOOK)}`,
    prompt: ``,
    schema: questionSchema,
  });

  return result.toJsonResponse();
}
