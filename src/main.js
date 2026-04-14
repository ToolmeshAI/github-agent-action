import { runFromEnv } from "./index.js";

try {
  await runFromEnv();
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
}
