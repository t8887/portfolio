// Fails when a source file is not valid UTF-8, or contains U+FFFD / mojibake (e.g. saved as
// Windows-1252 by PowerShell and then re-read as UTF-8).
// Checks .ts/.tsx/.scss/.md/.json under app/, docs/ and the project root.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const EXTENSIONS = new Set([".ts", ".tsx", ".scss", ".md", ".json"]);
const SKIP = new Set(["node_modules", "build", ".react-router", ".git", ".husky", ".claude"]);
const decoder = new TextDecoder("utf-8", { fatal: true });

/** Files in `dir`; recurses into subfolders only when `deep` is true (the root is shallow). */
function collect(dir, deep) {
  return readdirSync(dir).flatMap((name) => {
    if (SKIP.has(name)) return [];
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return deep ? collect(path, true) : [];
    return EXTENSIONS.has(extname(name)) ? [path] : [];
  });
}

const files = [
  ...collect(".", false),
  ...collect("app", true),
  ...collect("docs", true),
  ...collect("scripts", true),
];
// A failed decode leaves U+FFFD behind; the regex finds UTF-8 text that was mis-read as Windows-1252 ("Ã©" for "é").
const SUSPECT = /\xC3[\x80-\xBF]|\xE2\x80|\xC2[\xA0-\xBF]/;
const REPLACEMENT = String.fromCharCode(0xfffd);

const bad = files.filter((file) => {
  try {
    const text = decoder.decode(readFileSync(file));
    return text.includes(REPLACEMENT) || SUSPECT.test(text);
  } catch {
    return true;
  }
});

if (bad.length > 0) {
  console.error(
    `Not valid UTF-8 or contains replacement characters / mojibake:\n${bad.map((file) => `  ${file}`).join("\n")}`,
  );
  console.error("Re-save as UTF-8. With PowerShell, always pass -Encoding utf8 to Set-Content/Out-File.");
  process.exit(1);
}
process.stdout.write(`encoding ok (${files.length} files)
`);
