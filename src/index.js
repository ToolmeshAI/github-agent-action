import { appendFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { buildBrief, buildManifest } from "./brief.js";

export async function buildArtifacts({ goal, scope, acceptance, outputDir, language = "en" }) {
  if (!goal) {
    throw new Error("Missing required input: goal");
  }
  if (!scope) {
    throw new Error("Missing required input: scope");
  }
  if (!acceptance) {
    throw new Error("Missing required input: acceptance");
  }

  await mkdir(outputDir, { recursive: true });

  const briefPath = path.join(outputDir, "brief.md");
  const manifestPath = path.join(outputDir, "manifest.json");
  const brief = buildBrief({ goal, scope, acceptance, language });
  const manifest = buildManifest({ goal, scope, acceptance, language, briefPath, manifestPath });

  await writeFile(briefPath, `${brief}`, "utf8");
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  return { briefPath, manifestPath };
}

export async function runFromEnv({ env = process.env, cwd = process.cwd(), stdout = process.stdout } = {}) {
  const outputDir = env.INPUT_OUTPUT_DIR ?? path.join(cwd, "artifacts");
  const language = env.INPUT_LANGUAGE ?? "en";
  const result = await buildArtifacts({
    goal: env.INPUT_GOAL,
    scope: env.INPUT_SCOPE,
    acceptance: env.INPUT_ACCEPTANCE,
    outputDir,
    language,
  });

  if (env.GITHUB_OUTPUT) {
    await appendFile(
      env.GITHUB_OUTPUT,
      `brief_path=${result.briefPath}\nmanifest_path=${result.manifestPath}\n`,
      "utf8",
    );
  }

  stdout.write(`brief: ${result.briefPath}\nmanifest: ${result.manifestPath}\n`);
  return result;
}
