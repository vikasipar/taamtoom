# TaamToom: a face for your AI agent

An animated 3D character that listens, thinks, works and talks along with your agent's replies. One line in React and Next.js, one script tag anywhere else.

<img src="assets/demo.gif" width="480" alt="A support chat with an animated character above it. It thinks while the agent looks up a refund, talks as the reply arrives, then looks happy.">

[Website](https://taamtoom.com) · [Docs](https://taamtoom.com/docs) · [Characters](https://taamtoom.com/collection) · [npm](https://www.npmjs.com/package/taamtoom)

## React and Next.js

```bash
npm install taamtoom
```

```tsx
"use client";
import { useChat } from "@ai-sdk/react";
import { AiFace } from "taamtoom";

export function Assistant() {
  const chat = useChat();
  return <AiFace agent="support-bot" chat={chat} />;
}
```

It follows the chat by itself: thinking, searching, working, talking, then settling into the reply's mood. Not using `useChat`? Wrap your own `fetch`, WebSocket or voice stream instead: see the [package README](packages/taamtoom/README.md).

## Any other website

```html
<script src="https://taamtoom.com/embed.js" defer></script>
<ai-face agent="support-bot"></ai-face>
```

```js
// Where your page fetches the reply. Use res as you did before.
const face = document.querySelector("ai-face");
const reply = await fetch("/api/chat", { method: "POST", body });
const res = face?.follow?.(reply) ?? reply;
```

## Why give an agent a face?

People can't see what an agent is doing. A spinner looks the same whether it's searching, stuck or finished. A character shows which one it is, and looks sorry when something fails.

It isn't right for every product. [What the research says, both sides](https://taamtoom.com/guides/should-your-chatbot-have-a-face).

## What's here

| Folder | What it is | Licence |
| --- | --- | --- |
| [`packages/taamtoom`](packages/taamtoom) | The React component published on npm | [TaamToom terms](packages/taamtoom/LICENSE) |
| [`examples/next-ai-chat`](examples/next-ai-chat) | A Next.js chat app with a face, ready to copy | [MIT](examples/next-ai-chat/LICENSE) |

The React code is here to read, and to use with TaamToom. The engine that draws the characters isn't open source: the component loads it from `taamtoom.com`.

## Price

Free, with a small "face by TaamToom" link under the character. Free characters are shared, so another product can have the same one. To make one yours alone, [claim it once](https://taamtoom.com/pricing): no subscription, nothing per minute.

## Privacy

Everything runs in the page. Nothing your users type or say is sent to us. We count which websites load the script, by their address.

## Questions and problems

[Open an issue](../../issues), or write to [hello@taamtoom.com](mailto:hello@taamtoom.com). If it's useful, a star helps other people find it.
