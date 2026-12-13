#!/usr/bin/env node
import { syncSchemas } from "./sync";

const args = process.argv.slice(2);
const command = args[0];

function printHelp() {
  console.log(`
Usage: ktheme-schema <command> [options] [targets...]

Commands:
  sync              Migrate and validate theme schema definitions

Options:
  --check                 Dry-run check mode: verify schema validity and detect drift without writing to disk
  --apply                 Apply migrations and write formatted JSON to disk (default)
  --min-processed <n>     Fail if fewer than <n> theme files are processed (defaults to 1 when CI=true, 0 otherwise)
  -h, --help              Show this help message
`);
}

function parseMinProcessed(args: string[]): {
  minProcessed: number;
  consumedIndices: Set<number>;
} {
  const consumedIndices = new Set<number>();
  let explicitValue: string | undefined;

  for (let i = 1; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--min-processed") {
      consumedIndices.add(i);
      if (i + 1 >= args.length || args[i + 1].startsWith("-")) {
        console.error(
          "[ERR] --min-processed requires a non-negative integer value.",
        );
        process.exit(1);
      }
      explicitValue = args[i + 1];
      consumedIndices.add(i + 1);
      i++;
    } else if (arg.startsWith("--min-processed=")) {
      consumedIndices.add(i);
      explicitValue = arg.slice("--min-processed=".length);
    }
  }

  if (explicitValue !== undefined) {
    if (!/^\d+$/.test(explicitValue)) {
      console.error(
        `[ERR] Invalid --min-processed value "${explicitValue}": expected a non-negative integer.`,
      );
      process.exit(1);
    }
    return {
      minProcessed: parseInt(explicitValue, 10),
      consumedIndices,
    };
  }

  const isCI = process.env.CI === "true" || process.env.CI === "1";
  return {
    minProcessed: isCI ? 1 : 0,
    consumedIndices,
  };
}

async function main() {
  if (!command || command === "--help" || command === "-h") {
    printHelp();
    process.exit(0);
  }

  if (command === "sync") {
    const isCheck = args.includes("--check");
    const isApply = args.includes("--apply") || !isCheck;
    const { minProcessed, consumedIndices } = parseMinProcessed(args);

    const targets = args
      .slice(1)
      .filter(
        (arg, idx) =>
          !consumedIndices.has(idx + 1) &&
          !arg.startsWith("--") &&
          !arg.startsWith("-"),
      );

    const result = syncSchemas({
      targets: targets.length > 0 ? targets : undefined,
      check: isCheck,
      apply: isApply,
      minProcessed,
    });

    if (result.errors > 0) {
      process.exit(1);
    }
    process.exit(0);
  }

  console.error(`Unknown command: ${command}`);
  printHelp();
  process.exit(1);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
