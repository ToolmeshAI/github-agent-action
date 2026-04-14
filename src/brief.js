export function buildBrief({ goal, scope, acceptance, language = "en" }) {
  const scopeItems = toList(scope);
  const acceptanceItems = toList(acceptance);
  const isChinese = language.toLowerCase().startsWith("zh");

  const title = isChinese ? "# 执行简报" : "# Execution Brief";
  const goalLabel = isChinese ? "## 目标" : "## Goal";
  const scopeLabel = isChinese ? "## 范围" : "## Scope";
  const acceptanceLabel = isChinese ? "## 验收标准" : "## Acceptance";
  const notesLabel = isChinese ? "## 交付说明" : "## Delivery Notes";
  const notes = isChinese
    ? "输出应尽量短、清晰、可交给后续 agent 或人工继续执行。"
    : "Keep the deliverable concise, concrete, and easy to hand to another agent or human operator.";

  return [
    title,
    "",
    goalLabel,
    goal,
    "",
    scopeLabel,
    ...scopeItems.map((item) => `- ${item}`),
    "",
    acceptanceLabel,
    ...acceptanceItems.map((item) => `- ${item}`),
    "",
    notesLabel,
    notes,
    "",
  ].join("\n");
}

export function buildManifest({ goal, scope, acceptance, language, briefPath, manifestPath }) {
  return {
    goal,
    scope: toList(scope),
    acceptance: toList(acceptance),
    language,
    artifacts: {
      markdown: briefPath,
      json: manifestPath,
    },
  };
}

function toList(value) {
  return String(value)
    .split("\n")
    .map((item) => item.replace(/^- /, "").trim())
    .filter(Boolean);
}
