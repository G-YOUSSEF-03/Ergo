import { useCallback, useState } from "react";
import type { Screen } from "./types";
import Splash from "./components/Splash";
import Login from "./components/Login";
import Chat from "./components/Chat";
import Voice from "./components/Voice";

export default function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const go = useCallback((s: Screen) => () => setScreen(s), []);

  switch (screen) {
    case "splash": return <Splash onDone={go("login")} />;
    case "login":  return <Login onEnter={go("chat")} />;
    case "voice":  return <Voice onStop={go("chat")} />;
    default:       return <Chat onVoice={go("voice")} onSignOut={go("login")} />;
  }
}
