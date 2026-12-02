import "server-only";
import { checkBotId } from "botid/server";

// Fails open: a BotID outage, or `next start` off Vercel (no OIDC token), shouldn't block real enquiries
export async function isBotRequest(): Promise<boolean> {
  try {
    const verification = await checkBotId();
    return verification.isBot;
  } catch (error) {
    console.error("Contact form: BotID check failed", error);
    return false;
  }
}
