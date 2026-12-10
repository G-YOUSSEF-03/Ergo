// The only file you need to change to connect a real model.
// Replace the body of askErgo() with a call to your API.
const REPLIES = [
  "Sorry, I can’t reply right now. I’m not connected to a model yet, but I’ll be able to help soon.",
  "Sorry, I can’t answer that yet. My brain is still being set up, so please try again later.",
  "Sorry, I can’t reply to new messages at the moment. Check back soon and I’ll be ready.",
];
let turn = 0;

export async function askErgo(_message: string): Promise<string> {
  await new Promise((r) => setTimeout(r, 1200));
  return REPLIES[turn++ % REPLIES.length];
}
