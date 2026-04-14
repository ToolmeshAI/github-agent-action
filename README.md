[English](./README.md) | [中文](./README.zh-CN.md)

# github-agent-action

![github-agent-action social preview](./docs/assets/social-preview.png)

`github-agent-action` is a small Node-based GitHub Action that turns workflow inputs into a markdown execution brief and a JSON manifest.

It is intentionally narrow: useful when you need a clean handoff artifact for a later agent run, reviewer, or operator, without pretending to be a full GitHub automation platform.

## Quick Proof

- reads normal GitHub Actions inputs such as `goal`, `scope`, and `acceptance`
- writes `brief.md` and `manifest.json` to a chosen artifact directory
- exposes both paths through `GITHUB_OUTPUT`
- keeps the implementation small enough to audit in one read

## When to use it

- create a handoff brief before an agent or human works on a repo
- normalize `workflow_dispatch` inputs into a durable artifact
- keep run context visible instead of burying it in raw workflow YAML

## Quick start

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

## Demo

- Social preview: [docs/assets/social-preview.png](./docs/assets/social-preview.png)
- Terminal demo: [docs/assets/demo-terminal.png](./docs/assets/demo-terminal.png)
- Animated demo: [docs/assets/demo.gif](./docs/assets/demo.gif)

## Repository docs

- [Release notes: v0.1.0](./docs/releases/v0.1.0.md)
- [Contributing](./CONTRIBUTING.md)
- [Security policy](./SECURITY.md)
- [Support](./SUPPORT.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)

## Example workflow

- [examples/workflow.yml](./examples/workflow.yml)

## Related repos

- [`ToolmeshAI`](https://github.com/ToolmeshAI)
- [`docs-to-context`](https://github.com/ToolmeshAI/docs-to-context)
- [`browser-agent-starter`](https://github.com/ToolmeshAI/browser-agent-starter)

## License

MIT. See [LICENSE](./LICENSE).
