# Chat with a face (Next.js and the Vercel AI SDK)

A small starter you can clone: a Next.js chat app built with the Vercel AI SDK (`useChat` on the page, `streamText` with the Anthropic provider on the server). A face sits beside the chat and reacts as the conversation goes: it thinks while the reply is on its way, and speaks as it streams in. One line connects them.

## Setup

1. Copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

## The line that matters

In `app/page.tsx`, with `import { AiFace } from "taamtoom"`:

```tsx
<AiFace agent="my-agent" size={120} chat={chat} />
```

That is all the face needs. Swap `my-agent` for your own agent name, and change the model or the system prompt in `app/api/chat/route.ts`.

This starter targets AI SDK v5.
