import { config } from "dotenv";
import { resolve } from "node:path";
import ws from "ws";

// Load .env.local (real Supabase keys) the same way Next does, so the RLS
// integration tests can reach the live project. Never committed — see
// .gitignore. Mocked unit tests don't depend on these.
config({ path: resolve(process.cwd(), ".env.local"), quiet: true });

// Node < 22 has no global WebSocket; supabase-js constructs a Realtime client
// eagerly and throws without one. We never use Realtime in tests — this just
// lets the client instantiate. (Next/Vercel's runtime provides it in prod.)
if (typeof globalThis.WebSocket === "undefined") {
  (globalThis as { WebSocket?: unknown }).WebSocket = ws;
}
