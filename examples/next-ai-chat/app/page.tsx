"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { AiFace } from "taamtoom";

export default function Page() {
  const chat = useChat(); // AI SDK v5: talks to /api/chat by default
  const [input, setInput] = useState("");

  return (
    <main style={{ display: "flex", gap: 24, maxWidth: 720, margin: "0 auto", padding: 24 }}>
      {/* The face. It follows the chat by itself: thinking, working, speaking. */}
      <AiFace agent="my-agent" size={120} chat={chat} />

      <div style={{ flex: 1 }}>
        {chat.messages.map((m) => (
          <p key={m.id}>
            <strong>{m.role === "user" ? "You" : "Agent"}: </strong>
            {m.parts.map((part, i) => (part.type === "text" ? <span key={i}>{part.text}</span> : null))}
          </p>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!input.trim()) return;
            chat.sendMessage({ text: input });
            setInput("");
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Say something"
            style={{ width: "70%" }}
          />
          <button type="submit" disabled={chat.status !== "ready"}>
            Send
          </button>
        </form>
      </div>
    </main>
  );
}
