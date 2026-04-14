import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { buildArtifacts } from "../src/index.js";

const outputDir = await mkdtemp(path.join(tmpdir(), "github-agent-action-demo-"));
const result = await buildArtifacts({
  goal: "Prepare a launch brief for a new GitHub repo",
  scope: "README\nrelease notes\nsocial preview",
  acceptance: "Clear checklist\nNo filler tasks\nPaths exported",
  outputDir,
  language: "en",
});

const manifest = JSON.parse(await readFile(result.manifestPath, "utf8"));

console.log("Agent brief artifacts generated");
console.log(`brief: ${result.briefPath}`);
console.log(`manifest: ${result.manifestPath}`);
console.log(`goal: ${manifest.goal}`);
console.log(`scope: ${manifest.scope.join(", ")}`);
console.log(`acceptance: ${manifest.acceptance.join(", ")}`);
