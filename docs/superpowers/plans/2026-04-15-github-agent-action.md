# github-agent-action Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a publish-quality Node 20 GitHub Action that emits an execution brief and JSON manifest from workflow inputs.

**Architecture:** Keep the runtime tiny by using Node built-ins only. Separate the entrypoint from pure action helpers so tests can validate behavior through the real CLI surface without pulling in external libraries.

**Tech Stack:** Node.js 20, CommonJS, `node:test`, GitHub Actions metadata

---

### Task 1: Red Test for Artifact Generation

**Files:**
- Create: `test/main.test.js`
- Create: `package.json`

- [ ] **Step 1: Write the failing test**

```js
test("writes a markdown brief and JSON manifest and reports both outputs", () => {
  const result = runAction({
    INPUT_GOAL: "Publish a concise repo setup brief",
    INPUT_SCOPE: "- Create the repo structure\n- Generate artifacts for downstream agents",
    INPUT_ACCEPTANCE: "- Artifacts exist\n- Paths are exported",
    INPUT_OUTPUT_DIR: outputDir,
    INPUT_LANGUAGE: "English",
    GITHUB_OUTPUT: githubOutput
  });

  assert.equal(result.status, 0, result.stderr || result.stdout);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL because `src/main.js` does not exist yet

- [ ] **Step 3: Write minimal implementation**

```js
// src/main.js
const { run } = require("./action");

run(process.env).catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS for artifact generation and required-input behavior

- [ ] **Step 5: Commit**

```bash
git add package.json test/main.test.js src/main.js src/action.js
git commit -m "feat: add action artifact generator"
```

### Task 2: Publish-Quality Repository Assets

**Files:**
- Create: `action.yml`
- Create: `README.md`
- Create: `README.zh-CN.md`
- Create: `examples/workflow.yml`
- Create: `.github/workflows/ci.yml`
- Create: `.github/pull_request_template.md`
- Create: `LICENSE`
- Create: `CONTRIBUTING.md`
- Create: `SECURITY.md`
- Create: `SUPPORT.md`
- Create: `CODE_OF_CONDUCT.md`
- Create: `docs/releases/v0.1.0.md`

- [ ] **Step 1: Write the required repository metadata**

```yaml
name: github-agent-action
description: Turn workflow inputs into a structured brief and manifest for downstream agent runs.
```

- [ ] **Step 2: Add example usage and CI verification**

Run: `npm pack --dry-run`
Expected: Archive preview includes action metadata, docs, examples, source, and tests

- [ ] **Step 3: Commit**

```bash
git add action.yml README.md README.zh-CN.md examples/workflow.yml \
  .github/workflows/ci.yml .github/pull_request_template.md \
  LICENSE CONTRIBUTING.md SECURITY.md SUPPORT.md CODE_OF_CONDUCT.md \
  docs/releases/v0.1.0.md .gitignore
git commit -m "docs: add publish-ready repository assets"
```
