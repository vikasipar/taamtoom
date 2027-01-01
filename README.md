<h1 align="center">TaamToom: animated avatars for AI agents and chatbots</h1>

<p align="center"><b>TaamToom gives any AI agent a face:</b> an animated 3D character that follows the agent's replies and shows people what it's doing.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/taamtoom"><img src="https://img.shields.io/npm/v/taamtoom?color=ee5a36&label=npm" alt="TaamToom version on npm"></a>
  <img src="https://img.shields.io/badge/React-18%2B-1f1a16" alt="Works with React 18 and later">
  <img src="https://img.shields.io/badge/Next.js-ready-1f1a16" alt="Works with Next.js">
  <img src="https://img.shields.io/badge/types-included-1f1a16" alt="TypeScript types included">
</p>

<p align="center">
  <a href="https://taamtoom.com">Website</a> ·
  <a href="https://taamtoom.com/docs">Docs</a> ·
  <a href="https://taamtoom.com/collection">Meet the characters</a> ·
  <a href="https://taamtoom.com/pricing">Pricing</a>
</p>

<table align="center">
  <tr>
    <td><img src="assets/support.gif" width="270" alt="Mira, an animated person with a headset, above a support chat. She thinks, looks up an order, then talks as the reply about a refund arrives."></td>
    <td><img src="assets/tutor.gif" width="270" alt="An animated person with red curly hair and glasses above an AI tutor chat. He thinks, then explains why the sky is blue."></td>
    <td><img src="assets/booking.gif" width="270" alt="A round blue character above a booking chat. It works on a change, looks sorry when the request times out, then confirms the booking."></td>
  </tr>
  <tr>
    <td align="center"><b>Support agent</b><br>thinks, searches, answers</td>
    <td align="center"><b>AI tutor</b><br>explains like somebody's there</td>
    <td align="center"><b>Booking agent</b><br>looks sorry, then sorts it out</td>
  </tr>
</table>

<p align="center"><i>Recorded from the real thing. All three characters are free.</i></p>

## Add it in one minute

**React and Next.js**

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

**Any other website**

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

`agent` is your agent's name or ID. The same name always gives the same character, on every device.

## No chat window yet? Use ours

Two lines add a chat button and window with the face already connected:

```html
<script src="https://taamtoom.com/chat.js" defer></script>
<ai-chat agent="support-bot" url="/api/chat"></ai-chat>
```

`url` is the address on your server that answers messages. You bring the AI model, and messages never pass through us. Show the character `small`, `large` or `full`, like a video call. [Try all three live](https://taamtoom.com/chat-widget).

## What it shows

<p align="center"><img src="assets/states.png" width="900" alt="One character in six states: listening, thinking, searching, talking, sorry and done."></p>

A spinner looks the same whether your agent is searching, stuck or finished. A face shows which. It reads the reply as it arrives and changes by itself, so you don't write code to switch moods.

- **Chat or voice.** It talks along with text, or moves its mouth to a live voice call.
- **Any model.** OpenAI, Anthropic, Gemini, Ollama, LangChain, the Vercel AI SDK, AG-UI, plain text or your own JSON.
- **Light.** Under 90 KB with 3D. It falls back to 2D by itself, and pauses when it's off screen.
- **Private.** Everything runs in the page. Nothing your users type or say is sent to us.
- **Safe.** If our script is blocked, your chat carries on without a face.
- **Accessible.** Screen reader labels, and it holds still for people who prefer reduced motion.

## Pick a face

```tsx
<AiFace agent="support-bot" />                   {/* the name picks the character */}
<AiFace agent="tutor" person="theo" />           {/* one of our people */}
<AiFace agent="booking-bot" species="puff" />    {/* a family you choose */}
```

Eight families and four people are free. [See them all](https://taamtoom.com/collection).

## Try the example app

[`examples/next-ai-chat`](examples/next-ai-chat) is a small Next.js chat with a face, ready to copy. It uses the Vercel AI SDK and Claude.

## Questions

### How do I add an animated avatar to my AI chatbot?

In React or Next.js, run `npm install taamtoom` and put `<AiFace agent="your-agent" chat={chat} />` beside your chat. On any other site, add one script tag and the `<ai-face>` tag.

### Is TaamToom free?

Yes, with a small "face by TaamToom" link under the character. Free characters are shared, so another product can have the same one. You can [claim a character](https://taamtoom.com/pricing) with a single payment to make it yours alone. There's no subscription and no fee per minute.

### Does it include a chatbot or an AI model?

No AI model: you bring your own agent, and the character shows what it's doing. If you have no chat window, there's [a small one](#no-chat-window-yet-use-ours) that connects to your agent.

### How is it different from a video avatar?

Live video avatars such as Tavus, Anam and Simli look like real people and charge by the minute. TaamToom is a character drawn on your user's own device, so more use costs you nothing. If you need a lifelike person, choose video. [Compare them](https://taamtoom.com/compare/live-video-avatars).

### Should my chatbot have a face at all?

Not always. It helps when people wait, stay a while or need to remember you. It can backfire when customers arrive angry and the bot can't help. [Both sides of the research](https://taamtoom.com/guides/should-your-chatbot-have-a-face).

### Is it open source?

No. The React code is here to read, and to use with TaamToom under [our terms](packages/taamtoom/LICENSE). The engine that draws the characters is loaded from `taamtoom.com`. The [example app](examples/next-ai-chat/LICENSE) is MIT, so copy it freely.

## Learn more

- [Every state, event and setting](https://taamtoom.com/docs)
- [React package: `follow()`, voice, props](packages/taamtoom/README.md)
- [What to show while your AI agent thinks](https://taamtoom.com/guides/what-to-show-while-your-ai-agent-thinks)
- [Best avatars for AI agents, compared](https://taamtoom.com/compare/ai-agent-avatars)
- [Free mascot generator](https://taamtoom.com/tools/mascot-generator)

## Say hello

Made by [Vikas Ipar](https://www.linkedin.com/in/vikas-ipar/). Found a problem or have an idea? [Open an issue](https://github.com/vikasipar/taamtoom/issues) or write to [hello@taamtoom.com](mailto:hello@taamtoom.com).

If TaamToom made your agent nicer to talk to, a ⭐ helps others find it.
