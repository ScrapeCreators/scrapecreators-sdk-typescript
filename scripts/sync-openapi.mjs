import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = process.env.OPENAPI_URL || "https://docs.scrapecreators.com/openapi.json";
const response = await fetch(source);
if (!response.ok) throw new Error(`Failed to download OpenAPI contract: HTTP ${response.status}`);
const spec = await response.json();
if (typeof spec.openapi !== "string" || !spec.openapi.startsWith("3.")) {
  throw new Error("Downloaded document is not an OpenAPI 3.x contract");
}

const operations = [];
for (const pathItem of Object.values(spec.paths || {})) {
  for (const [method, operation] of Object.entries(pathItem)) {
    if (!["get", "post", "put", "patch", "delete"].includes(method)) continue;
    operations.push(operation);
  }
}
if (operations.length < 100) throw new Error(`Refusing incomplete contract with ${operations.length} operations`);
if (
  operations.some(
    (operation) => {
      const media = operation.responses?.["200"]?.content?.["application/json"];
      return !media?.schema && media?.example === undefined;
    },
  )
) {
  throw new Error("Every operation must have a JSON response schema or sample response");
}

const specPath = path.join(root, "openapi", "openapi.json");
fs.writeFileSync(specPath, JSON.stringify(spec));
const generated = spawnSync(process.execPath, [path.join(root, "scripts", "generate.mjs")], {
  cwd: root,
  stdio: "inherit",
});
if (generated.status !== 0) process.exit(generated.status ?? 1);
console.log(`synced ${operations.length} operations from ${source}`);
