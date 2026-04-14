# github-agent-action Design

## Goal

Create a small Node 20 GitHub Action that converts workflow inputs into two downstream-ready artifacts:

- a human-readable execution brief in Markdown
- a machine-readable manifest in JSON

## Constraints

- No heavy runtime dependencies
- Inputs: `goal`, `scope`, `acceptance`, `output-dir`, optional `language`
- Outputs: markdown artifact path and JSON artifact path
- Runtime behavior must work in GitHub Actions through environment variables and `GITHUB_OUTPUT`

## Architecture

- `src/main.js` will be the GitHub Action entrypoint and CLI-style runner for local tests.
- `src/action.js` will hold pure helpers for input reading, normalization, artifact generation, and output export.
- Tests will start as process-level integration checks that execute `src/main.js`, then validate files and failure handling.

## Artifact Shape

- Markdown file: `execution-brief.md`
- JSON file: `execution-manifest.json`
- The manifest will contain the normalized user inputs, generated timestamp, and absolute artifact paths.

## Error Handling

- Missing required inputs should produce a clear error message and non-zero exit code.
- Output directories should be created recursively.
- Output path export should append to `GITHUB_OUTPUT` when present and fall back to stdout logging otherwise.

## Testing

- Verify artifact generation and path export
- Verify input normalization for multiline bullets
- Verify default language handling
- Verify missing-input failure behavior
