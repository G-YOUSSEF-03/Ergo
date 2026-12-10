export type Screen = "splash" | "login" | "chat" | "voice";

export interface Message {
  id: number;
  role: "user" | "agent";
  text: string;
  pending?: boolean;
}
