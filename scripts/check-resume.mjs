// Fails unless site.links.resume is an https URL. The résumé is a shared link that opens in a new tab,
// so there is no local file to check. Node strips the TypeScript types on import.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { site } = await import(pathToFileURL(resolve("app/content/site.ts")).href);
const href = site.links.resume;

let valid = false;
try {
  valid = new URL(href).protocol === "https:";
} catch {
  valid = false;
}

if (!valid) {
  process.stderr.write(`site.links.resume must be an https URL, but it is: ${href}\n`);
  process.exit(1);
}
process.stdout.write(`resume ok (${href})\n`);
