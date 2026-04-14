[English](./README.md) | [中文](./README.zh-CN.md)

# github-agent-action

![github-agent-action social preview](./docs/assets/social-preview.png)

`github-agent-action` 是一个小型 Node GitHub Action，用来把 workflow 输入整理成 Markdown 执行简报和 JSON manifest。

它的定位很克制：适合在后续 agent、审阅者或人工接手前先生成一个干净的交付物，而不是伪装成完整的 GitHub 自动化平台。

## 快速说明

- 读取标准 GitHub Actions 输入，如 `goal`、`scope`、`acceptance`
- 输出 `brief.md` 和 `manifest.json` 到指定目录
- 通过 `GITHUB_OUTPUT` 暴露两个产物路径
- 实现足够小，基本可以一眼审完

## 适用场景

- 在 agent 或人工处理仓库前先生成 handoff brief
- 把 `workflow_dispatch` 输入整理成可留存产物
- 不希望上下文只埋在 workflow YAML 里

## 快速开始

```yaml
- uses: ToolmeshAI/github-agent-action@v0.1.0
  with:
    goal: Prepare a release checklist
    scope: |
      README
      release notes
      social preview
    acceptance: |
      Checklist grouped by surface
      No filler steps
```

## 演示素材

- 社交预览图：[docs/assets/social-preview.png](./docs/assets/social-preview.png)
- 终端演示图：[docs/assets/demo-terminal.png](./docs/assets/demo-terminal.png)
- 动图演示：[docs/assets/demo.gif](./docs/assets/demo.gif)

## 仓库文档

- [Release notes: v0.1.0](./docs/releases/v0.1.0.md)
- [Contributing](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)
- [Support](./SUPPORT.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)

## 示例工作流

- [examples/workflow.yml](./examples/workflow.yml)

## 相关仓库

- [`ToolmeshAI`](https://github.com/ToolmeshAI)
- [`docs-to-context`](https://github.com/ToolmeshAI/docs-to-context)
- [`browser-agent-starter`](https://github.com/ToolmeshAI/browser-agent-starter)

## 许可证

MIT，见 [LICENSE](./LICENSE)。
