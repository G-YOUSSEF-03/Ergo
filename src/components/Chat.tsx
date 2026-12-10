import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Message } from "../types";
import { askErgo } from "../lib/agent";
import Logo from "./Logo";
import { MicIcon, ResetIcon, SendIcon, SignOutIcon } from "./icons";

const GREETING = "Hi, I’m Ergo. Type a message or tap the mic to talk.";
const hello = (): Message[] => [{ id: 0, role: "agent", text: GREETING }];

interface Props {
  onVoice: () => void;
  onSignOut: () => void;
}

export default function Chat({ onVoice, onSignOut }: Props) {
  const [messages, setMessages] = useState<Message[]>(hello);
  const [text, setText] = useState("");
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages]);

  async function send(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    const userId = nextId.current++;
    const agentId = nextId.current++;
    setText("");
    setMessages((m) => [
      ...m,
      { id: userId, role: "user", text: value },
      { id: agentId, role: "agent", text: "Thinking…", pending: true },
    ]);
    const reply = await askErgo(value);
    setMessages((m) =>
      m.map((x) => (x.id === agentId ? { ...x, text: reply, pending: false } : x))
    );
  }

  function reset() {
    setMessages(hello());
  }

  return (
    <section className="screen chat" aria-label="Chat with Ergo">
      <header>
        <Logo width={26} height={30} />
        <b>Ergo</b>
        <div className="sp">
          <button className="icon" aria-label="New chat" onClick={reset}>
            <ResetIcon />
          </button>
          <button className="icon" aria-label="Sign out" onClick={onSignOut}>
            <SignOutIcon />
          </button>
        </div>
      </header>
      <div className="log" ref={logRef}>
        <div className="inner" aria-live="polite">
          {messages.map((m) =>
            m.role === "user" ? (
              <div key={m.id} className="me">
                {m.text}
              </div>
            ) : (
              <div key={m.id} className={m.pending ? "row thinking" : "row"}>
                <Logo className="ergo" width={24} height={27} />
                <p className={m.pending ? "think" : undefined}>{m.text}</p>
              </div>
            )
          )}
        </div>
      </div>
      <form className="bar" onSubmit={send}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask Ergo"
          autoComplete="off"
          aria-label="Message"
        />
        <button type="button" className="icon" aria-label="Start voice mode" onClick={onVoice}>
          <MicIcon />
        </button>
        <button type="submit" className="send" aria-label="Send">
          <SendIcon />
        </button>
      </form>
    </section>
  );
}
