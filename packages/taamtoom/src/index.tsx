import {
  createElement,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from "react";
import type { EVENTS, MOVES, PEOPLE, SPECIES, STATES } from "./names.js";

/**
 * The React face. It's a thin layer over the <ai-face> web component: the script that draws the
 * character comes from taamtoom.com once per page, so characters improve without a new version of this
 * package, and claimed ones are checked where they always are. This file makes that easy to use from
 * React: types, sizes that don't shift the page, and methods that are safe before the script is here.
 */
const SCRIPT = "https://taamtoom.com/embed.js";
const TAG = "ai-face";

export type FaceState = (typeof STATES)[number];
export type FaceEvent = (typeof EVENTS)[number];
export type FaceMove = (typeof MOVES)[number];
export type FacePerson = (typeof PEOPLE)[number];
export type FaceSpecies = (typeof SPECIES)[number];

/** An AG-UI event, forwarded as it comes. */
export interface AgUiEvent {
  type: string;
  [field: string]: unknown;
}

export interface SpeakOptions {
  /** Your agent's voice: an audio element, or a stream you play yourself. */
  audio?: HTMLMediaElement | MediaStream;
  wordsPerMinute?: number;
  /** Milliseconds the mood stays after the last word. */
  linger?: number;
}

/** What `useChat()` gives you, or anything shaped like it. */
export interface Chat {
  messages: readonly unknown[];
  status?: string;
  error?: unknown;
}

/** What `ref` gives you. Every method is safe to call before the script has loaded, or if it's blocked. */
export interface AiFaceHandle {
  /** Hand over a reply (a fetch `Response`, a stream, a socket, a live voice, a piece of text) and keep using what comes back. */
  follow<T>(source: T): T;
  /** An agent event, ours or AG-UI's: picks the state for you. */
  react(event: FaceEvent | AgUiEvent): void;
  /** Talks in the rhythm of the words, or along with your audio, then settles into their mood. */
  speak(text: string, options?: SpeakOptions): Promise<void>;
  /** A one-off move on top of the state (3D only). */
  play(move: FaceMove): void;
  /** The <ai-face> element itself. */
  readonly element: HTMLElement | null;
}

interface FaceProps {
  /** What the agent is doing or feeling. Leave it out when the face follows your chat by itself. */
  state?: FaceState;
  /** Width and height: pixels, or any CSS length. Default 96. */
  size?: number | string;
  /** What `useChat()` returns: the face follows it, with nothing else to wire up. */
  chat?: Chat;
  /** A selector for the text box to follow, such as "#message": it listens while people type. */
  input?: string;
  /** Show one of our people instead. Free: mira, theo, nia, jonah. */
  person?: FacePerson;
  /** Pin the family instead of letting the agent's name choose. */
  species?: FaceSpecies;
  variant?: string;
  colorway?: string;
  fabric?: string;
  eyes?: string;
  accessory?: string;
  wear?: string;
  /** Claimed characters only, like `brand`, `accent` and `product`. */
  kit?: string;
  brand?: string;
  accent?: string;
  product?: string;
  /** "svg" always uses the 2D version. By default it's 3D, with 2D as the fallback. */
  mode?: "svg";
  /** false stops it turning to follow the pointer. */
  followPointer?: boolean;
  /** false turns off drag-to-spin and reactions to taps. */
  interactive?: boolean;
  /** false makes it appear in place instead of dropping in. */
  arrive?: boolean;
  /** false stops it finding something to do when nothing is happening. */
  pastimes?: boolean;
  /** Quiet seconds before it does. */
  pastimeAfter?: number;
  /** A soft shadow on the ground. */
  shadow?: boolean;
  /** false shows a still pose (2D). */
  animated?: boolean;
  /** Where the script comes from. Only for testing. */
  src?: string;
}

/** A free face needs your agent's name or ID; a claimed one needs its key. */
type Who =
  | { /** Your agent's name or ID. The same value always gives the same character. */ agent: string; /** Your claimed character's key. */ claim?: string }
  | { agent?: string; claim: string };

export type AiFaceProps = Who & FaceProps & Omit<HTMLAttributes<HTMLElement>, keyof FaceProps | "children" | "dangerouslySetInnerHTML">;

/** The element's own methods, once the script has loaded. */
type FaceElement = HTMLElement & {
  follow<T>(source: T): T;
  react(event: string | object): string;
  speak(text: string, options?: SpeakOptions): Promise<void>;
  play(move: string): void;
};

/** Each prop and the attribute it sets. */
const ATTRIBUTES = {
  agent: "agent",
  claim: "claim",
  state: "state",
  size: "size",
  input: "input",
  person: "person",
  species: "species",
  variant: "variant",
  colorway: "colorway",
  fabric: "fabric",
  eyes: "eyes",
  accessory: "accessory",
  wear: "wear",
  kit: "kit",
  brand: "brand",
  accent: "accent",
  product: "product",
  mode: "mode",
  followPointer: "follow",
  interactive: "interactive",
  arrive: "arrive",
  pastimes: "pastimes",
  pastimeAfter: "pastime-after",
  shadow: "shadow",
  animated: "animated",
} as const;

/** Before the page is painted in a browser; the server has nothing to lay out, and older Reacts say so. */
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

const asked = new Set<string>();
/** Adds the script once, however many faces there are. One already on the page is used as it is. */
function load(src: string) {
  if (asked.has(src) || customElements.get(TAG) || [...document.scripts].some((s) => s.src === src)) return;
  asked.add(src);
  const script = document.createElement("script");
  const failed = () => {
    asked.delete(src); // The next face to appear may try again.
    script.remove();
    console.warn(`<AiFace>: couldn't load ${src}. Your chat still works, without a face. If your site has a Content Security Policy, allow it in script-src and connect-src.`);
  };
  script.async = true;
  script.onerror = failed;
  try {
    script.src = src;
    document.head.append(script);
  } catch {
    failed(); // Trusted Types can refuse the address.
  }
}

/** Sources that stay open and speak later, so following one can wait for the script. */
const staysOpen = (source: unknown) => !!source && typeof (source as EventTarget).addEventListener === "function";

export const AiFace = forwardRef<AiFaceHandle, AiFaceProps>(function AiFace(props, ref) {
  const { chat, src = SCRIPT, style, className, ...given } = props;
  const size = given.size ?? 96;
  const box = typeof size === "number" || /^\d+(\.\d+)?$/.test(size) ? `${size}px` : size;

  const rest: Record<string, unknown> = {};
  const attributes: Record<string, string | undefined> = {};
  for (const [prop, value] of Object.entries(given)) {
    if (!(prop in ATTRIBUTES)) rest[prop] = value;
    else if (value !== undefined && value !== null) attributes[ATTRIBUTES[prop as keyof typeof ATTRIBUTES]] = String(value);
  }

  const element = useRef<FaceElement>(null);
  const [ready, setReady] = useState(false);
  /** Asked for before the script arrived: what to follow, and the latest event. */
  const waiting = useRef<{ open: Set<unknown>; event?: string | object }>({ open: new Set() });

  // Set by hand, not by React: React 19 would write `follow` over the element's own follow(). Only what
  // changed is touched, so the state the face put on by itself stays until you ask for another.
  const set = useRef<Record<string, string | undefined>>({});
  useBeforePaint(() => {
    const el = element.current;
    if (!el) return;
    for (const name of new Set([...Object.keys(set.current), ...Object.keys(attributes)])) {
      const value = attributes[name];
      if (value === set.current[name]) continue;
      if (value === undefined) el.removeAttribute(name);
      else el.setAttribute(name, value);
    }
    set.current = attributes;
  });

  useEffect(() => {
    let here = true;
    load(src);
    void customElements.whenDefined(TAG).then(() => {
      if (!here) return;
      const el = element.current;
      const { open, event } = waiting.current;
      waiting.current = { open: new Set() };
      if (event) el?.react(event);
      for (const source of open) el?.follow(source);
      setReady(true);
    });
    return () => {
      here = false;
    };
  }, [src]);

  const status = chat?.status;
  const messages = chat?.messages;
  useEffect(() => {
    if (ready && chat) element.current?.follow(chat);
  }, [ready, chat, status, messages]);

  useImperativeHandle(ref, () => {
    const live = () => (typeof element.current?.follow === "function" ? element.current : null);
    return {
      follow<T>(source: T): T {
        const el = live();
        if (el) return el.follow(source);
        if (staysOpen(source)) waiting.current.open.add(source);
        return source;
      },
      react(event) {
        const el = live();
        if (el) el.react(event);
        else waiting.current.event = event;
      },
      speak: (text, options) => live()?.speak(text, options) ?? Promise.resolve(),
      play: (move) => live()?.play(move),
      get element() {
        return element.current;
      },
    };
  }, []);

  // Its room is kept from the first paint, so nothing moves when the character arrives.
  const room: CSSProperties = { display: "inline-block", width: box, height: box, verticalAlign: "middle", ...style };
  return createElement(TAG, { ...rest, class: className, style: room, ref: element, suppressHydrationWarning: true });
});
