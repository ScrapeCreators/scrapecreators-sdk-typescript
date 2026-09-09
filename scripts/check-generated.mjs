import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const generatedPath = path.join(root, "src", "generated.ts");
const before = fs.existsSync(generatedPath) ? fs.readFileSync(generatedPath, "utf8") : null;
const result = spawnSync(process.execPath, [path.join(root, "scripts", "generate.mjs")], {
  cwd: root,
  encoding: "utf8",
});

process.stdout.write(result.stdout || "");
process.stderr.write(result.stderr || "");
if (result.status !== 0) process.exit(result.status ?? 1);

const after = fs.readFileSync(generatedPath, "utf8");
if (before !== after) {
  console.error("Generated SDK is stale. Run `pnpm generate` and commit src/generated.ts.");
  process.exit(1);
}
