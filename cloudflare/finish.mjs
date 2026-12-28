// Runs after the static build: adds Cloudflare's headers and removes the
// privacy page's files while it is still an unapproved draft.
import { copyFileSync, readdirSync, readFileSync, rmSync } from "node:fs";

copyFileSync("cloudflare/_headers", "out/_headers");
if (/privacyApproved: false/.test(readFileSync("components/site.ts", "utf8"))) {
  for (const f of readdirSync("out")) if (/^privacy(\.|$)/.test(f)) rmSync(`out/${f}`, { recursive: true });
}
