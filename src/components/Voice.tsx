import { useEffect, useRef, useState } from "react";

const SHAPE = [0.25, 0.5, 0.85, 1, 0.7, 0.5, 0.3];
const PHRASE = "Hey Ergo, can you help me plan my week?";

export default function Voice({ onStop }: { onStop: () => void }) {
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [said, setSaid] = useState("");

  // waveform animation
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      bars.current.forEach((b, i) => b && (b.style.height = `${30 + 90 * SHAPE[i]}px`));
      return;
    }
    let raf = 0;
    const tick = (ts: number) => {
      bars.current.forEach((b, i) => {
        if (!b) return;
        const v = 0.35 + 0.65 * Math.abs(Math.sin(ts / 260 + i * 1.3) * Math.cos(ts / 410 + i));
        b.style.height = `${18 + 130 * SHAPE[i] * v}px`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // live transcript typing
  useEffect(() => {
    let k = 0, t: ReturnType<typeof setTimeout>;
    const step = () => {
      setSaid(PHRASE.slice(0, ++k));
      if (k < PHRASE.length) t = setTimeout(step, 55);
      else t = setTimeout(() => { k = 0; step(); }, 2200);
    };
    step();
    return () => clearTimeout(t);
  }, []);

  // Esc to stop
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onStop();
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onStop]);

  return (
    <section className="screen voice" aria-label="Voice mode">
      <span className="tag">Ergo</span>
      <div className="wave" aria-hidden="true">
        {SHAPE.map((_, i) => <i key={i} ref={(el) => { bars.current[i] = el; }} />)}
      </div>
      <div className="said">{said}</div>
      <button className="stop" aria-label="Stop voice mode" onClick={onStop} />
    </section>
  );
}
