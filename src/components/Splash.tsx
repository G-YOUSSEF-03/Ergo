import { useEffect } from "react";
import Logo from "./Logo";

export default function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <main className="screen splash" aria-label="Ergo">
      <Logo variant="mark" className="logo" width={110} height={128} />
    </main>
  );
}
