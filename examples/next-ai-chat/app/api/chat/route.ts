// Targets Vercel AI SDK v5 (ai ^5, @ai-sdk/anthropic ^2).
import { anthropic } from "@ai-sdk/anthropic";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: anthropic("claude-haiku-5-5"),
    system: "You are a friendly support agent.",
    messages: convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
