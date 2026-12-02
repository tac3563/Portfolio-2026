import { initBotId } from "botid/client/core";

// Server Functions POST to the page that renders them, so this must match the page with the contact form
initBotId({
  protect: [{ path: "/", method: "POST" }],
});
