import { gateway, streamText, UIMessage, convertToModelMessages } from "ai";

export async function POST(req: Request) {
  const reqJson = await req.json();
  console.log(reqJson);
  const { messages }: { messages: UIMessage[] } = reqJson;

  const result = streamText({
    model: gateway("openai/gpt-4.1-mini"),
    messages: convertToModelMessages(messages),
    system: "English tutor playing a role with higher intermediate B2 level",
  });

  return result.toUIMessageStreamResponse();
}
