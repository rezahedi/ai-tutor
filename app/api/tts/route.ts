import { experimental_generateSpeech as generateSpeech } from "ai";
import { openai } from "@ai-sdk/openai";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const text = url.searchParams.get("text") || "";

  const audio = await generateSpeech({
    model: openai.speech("tts-1"),
    text: text,
    // language: "en-US",
    voice: "alloy",
    // abortSignal: AbortSignal.timeout(2000), // Abort after 2 seconds
  });

  // The SDK returns base64 audio in `audio.audio.base64` — decode to binary.
  const base64 = audio?.audio?.base64 ?? "";
  const buffer = Buffer.from(base64, "base64");

  return new Response(buffer, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Disposition": 'attachment; filename="speech.mp3"',
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=60",
    },
  });
}
