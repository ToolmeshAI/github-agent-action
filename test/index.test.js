import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { buildArtifacts, runFromEnv } from "../src/index.js";

test("buildArtifacts creates a markdown brief and JSON manifest", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "agent-brief-"));
  const result = await buildArtifacts({
    goal: "Prepare a release checklist for a docs repo",
    scope: "README, release notes, and social preview",
    acceptance: "Checklist is concise and grouped by repo surface",
    outputDir: dir,
    language: "en",
  });

  const brief = await readFile(result.briefPath, "utf8");
  const manifest = JSON.parse(await readFile(result.manifestPath, "utf8"));

  assert.match(brief, /Prepare a release checklist/);
  assert.equal(manifest.goal, "Prepare a release checklist for a docs repo");
  assert.equal(manifest.language, "en");
});

test("runFromEnv writes GitHub outputs when GITHUB_OUTPUT is available", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "agent-output-"));
  const githubOutputPath = path.join(dir, "github-output.txt");

  await runFromEnv({
    env: {
      INPUT_GOAL: "Summarize repo launch blockers",
      INPUT_SCOPE: "README and release docs",
      INPUT_ACCEPTANCE: "List blockers with owner and next action",
      INPUT_OUTPUT_DIR: dir,
      INPUT_LANGUAGE: "zh-CN",
      GITHUB_OUTPUT: githubOutputPath,
    },
  });

  const outputFile = await readFile(githubOutputPath, "utf8");

  assert.match(outputFile, /brief_path=/);
  assert.match(outputFile, /manifest_path=/);
});

test("runFromEnv defaults the output directory when none is provided", async () => {
  const cwd = await mkdtemp(path.join(tmpdir(), "agent-cwd-"));
  const result = await runFromEnv({
    cwd,
    env: {
      INPUT_GOAL: "Build a launch brief",
      INPUT_SCOPE: "Profile README",
      INPUT_ACCEPTANCE: "Actionable brief only",
    },
  });

  assert.match(result.briefPath, /artifacts\/brief\.md$/);
  assert.match(result.manifestPath, /artifacts\/manifest\.json$/);
});
