# TaamToom for React

TaamToom gives any AI agent a face: an animated 3D character that follows the agent's replies and shows people what it's doing. For React 18 and later, and Next.js.

```bash
npm install taamtoom
```

```tsx
import { AiFace } from "taamtoom";

<AiFace agent="support-bot" />
```

`agent` is your agent's name or ID. The same value always gives the same character, on every device.

## With the Vercel AI SDK

Pass it the chat. It thinks, talks and settles into the reply's mood by itself.

```tsx
"use client";
import { useChat } from "@ai-sdk/react";
import { AiFace } from "taamtoom";

export function Assistant() {
  const chat = useChat();
  return <AiFace agent="support-bot" size={120} chat={chat} />;
}
```

## With your own fetch

Wrap the reply, and keep using it as before. Any model, any format.

```tsx
const face = useRef<AiFaceHandle>(null);

async function send(body: string) {
  const res = face.current!.follow(await fetch("/api/chat", { method: "POST", body }));
  // read res as you did before
}

return <AiFace ref={face} agent="support-bot" />;
```

`follow()` also takes a WebSocket, an EventSource, a voice call's `MediaStream`, or a piece of text at a time. If our script is blocked or hasn't loaded, it hands back what you gave it, so your chat keeps working.

## Set it yourself

```tsx
<AiFace agent="support-bot" state="thinking" />

face.current?.react("agent.searching");
face.current?.speak("All done!");
face.current?.play("celebrate");
```

## Make it yours

| Prop | What it does |
| --- | --- |
| `size` | Pixels, or any CSS length. Default 96 |
| `person` | One of our people: `mira`, `theo`, `nia` and `jonah` are free |
| `species`, `colorway`, `eyes`, `accessory` and more | Pin a trait instead of letting the name choose |
| `claim` | Your claimed character's key. It shows only on your domains |
| `input` | A text box to follow, such as `"#message"` |
| `followPointer`, `interactive`, `arrive`, `pastimes` | `false` turns each one off |

Every state, event and trait: [taamtoom.com/docs](https://taamtoom.com/docs)

## Good to know

- This package is a small layer for React. The character itself is drawn by a script it loads from `taamtoom.com`, once per page. If your site has a Content Security Policy, allow `https://taamtoom.com` in `script-src` and `connect-src`, and `data:` in `img-src`.
- Nothing your users type or say is sent to us. We count which websites load the script, by their address.
- Free characters show a small "face by TaamToom" link, and another product could have the same one. [Claim one](https://taamtoom.com/pricing) to make it yours alone.
- Use is covered by our [terms](https://taamtoom.com/terms).
