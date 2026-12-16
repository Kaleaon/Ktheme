import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(__dirname, "../dist/cli.js");
const indexPath = path.resolve(__dirname, "../dist/index.js");

test("CLI: prints help with --help", () => {
  const output = execFileSync(process.execPath, [cliPath, "--help"], {
    encoding: "utf-8",
  });
  assert.match(output, /Usage: ktheme-schema <command>/);
  assert.match(output, /sync/);
  assert.match(output, /--check/);
  assert.match(output, /--apply/);
});

test("CLI: fails with unknown command", () => {
  assert.throws(
    () => {
      execFileSync(process.execPath, [cliPath, "unknown-command"], {
        encoding: "utf-8",
        stdio: "pipe",
      });
    },
    (err) => {
      assert.equal(err.status, 1);
      return true;
    },
  );
});

test("CLI: sync --check passes on valid schema v2 theme", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-test-"));
  try {
    const validTheme = {
      schemaVersion: 2,
      metadata: {
        id: "test-theme",
        name: "Test Theme",
        description: "Valid test theme",
        author: "Tester",
        version: "1.0.0",
        tags: ["dark"],
      },
      darkMode: true,
      adaptation: {},
      colorScheme: {
        error: "#CF6679",
        onError: "#000000",
        errorContainer: "#EF4444",
        onErrorContainer: "#FEF2F2",
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        background: "#121212",
        onBackground: "#FFFFFF",
        surface: "#121212",
        onSurface: "#FFFFFF",
        outline: "#757575",
      },
    };
    const filePath = path.join(tmpDir, "theme.json");
    fs.writeFileSync(filePath, JSON.stringify(validTheme, null, 2), "utf-8");

    const output = execFileSync(
      process.execPath,
      [cliPath, "sync", "--check", filePath],
      { encoding: "utf-8" },
    );
    assert.match(output, /Errors: 0/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check ignores colorScheme key order on valid schema v2 theme", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-test-"));
  try {
    const validThemeReordered = {
      schemaVersion: 2,
      metadata: {
        id: "test-theme-ordered",
        name: "Test Theme Ordered",
        description: "Valid test theme with primary before error",
        author: "Tester",
        version: "1.0.0",
        tags: ["light"],
      },
      darkMode: false,
      adaptation: {},
      colorScheme: {
        primary: "#6750A4",
        onPrimary: "#FFFFFF",
        secondary: "#625B71",
        onSecondary: "#FFFFFF",
        background: "#FEF7FF",
        onBackground: "#1D1B20",
        surface: "#FEF7FF",
        onSurface: "#1D1B20",
        outline: "#79747E",
        error: "#B3261E",
        onError: "#FFFFFF",
        errorContainer: "#F9DEDC",
        onErrorContainer: "#410E0B",
      },
    };
    const filePath = path.join(tmpDir, "theme.json");
    fs.writeFileSync(
      filePath,
      JSON.stringify(validThemeReordered, null, 2),
      "utf-8",
    );

    const output = execFileSync(
      process.execPath,
      [cliPath, "sync", "--check", filePath],
      { encoding: "utf-8" },
    );
    assert.match(output, /Migrated: 0/);
    assert.match(output, /Errors: 0/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check detects drift on unmigrated theme and exits 1", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-test-"));
  try {
    const unmigratedTheme = {
      schemaVersion: 1,
      metadata: {
        id: "drift-theme",
        name: "Drift Theme",
        description: "Unmigrated test theme",
        author: "Tester",
        version: "1.0.0",
        tags: ["dark"],
      },
      colorScheme: {
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        background: "#121212",
        onBackground: "#FFFFFF",
        surface: "#121212",
        onSurface: "#FFFFFF",
        outline: "#757575",
        error: "#CF6679",
        onError: "#000000",
      },
      windowChrome: {
        titleBarHeight: 28,
      },
    };
    const filePath = path.join(tmpDir, "theme.json");
    fs.writeFileSync(
      filePath,
      JSON.stringify(unmigratedTheme, null, 2),
      "utf-8",
    );

    assert.throws(
      () => {
        execFileSync(process.execPath, [cliPath, "sync", "--check", filePath], {
          encoding: "utf-8",
          stdio: "pipe",
        });
      },
      (err) => {
        assert.equal(err.status, 1);
        assert.match(err.stderr || err.stdout, /Schema drift detected/);
        return true;
      },
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --apply migrates theme to schemaVersion 2", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-test-"));
  try {
    const unmigratedTheme = {
      schemaVersion: 1,
      metadata: {
        id: "apply-theme",
        name: "Apply Theme",
        description: "Theme to migrate",
        author: "Tester",
        version: "1.0.0",
        tags: ["dark"],
      },
      colorScheme: {
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        background: "#121212",
        onBackground: "#FFFFFF",
        surface: "#121212",
        onSurface: "#FFFFFF",
        outline: "#757575",
        error: "#CF6679",
        onError: "#000000",
      },
      windowChrome: {
        titleBarHeight: 28,
      },
    };
    const filePath = path.join(tmpDir, "theme.json");
    fs.writeFileSync(
      filePath,
      JSON.stringify(unmigratedTheme, null, 2),
      "utf-8",
    );

    const output = execFileSync(
      process.execPath,
      [cliPath, "sync", "--apply", filePath],
      { encoding: "utf-8" },
    );
    assert.match(output, /Migrated: 1/);
    assert.match(output, /Errors: 0/);

    const migrated = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    assert.equal(migrated.schemaVersion, 2);
    assert.ok(migrated.adaptation?.desktopAdaptation?.windowChrome);

    // Now sync --check must pass with 0 errors
    const checkOutput = execFileSync(
      process.execPath,
      [cliPath, "sync", "--check", filePath],
      { encoding: "utf-8" },
    );
    assert.match(checkOutput, /Errors: 0/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check --min-processed 1 fails on empty directory", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-empty-"));
  try {
    assert.throws(
      () => {
        execFileSync(
          process.execPath,
          [cliPath, "sync", "--check", "--min-processed", "1", tmpDir],
          { encoding: "utf-8", stdio: "pipe" },
        );
      },
      (err) => {
        assert.equal(err.status, 1);
        assert.match(
          err.stderr || err.stdout,
          /below the required minimum of 1/,
        );
        return true;
      },
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check defaults min-processed to 1 when CI=true", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-ci-empty-"));
  try {
    assert.throws(
      () => {
        execFileSync(process.execPath, [cliPath, "sync", "--check", tmpDir], {
          encoding: "utf-8",
          stdio: "pipe",
          env: { ...process.env, CI: "true" },
        });
      },
      (err) => {
        assert.equal(err.status, 1);
        assert.match(
          err.stderr || err.stdout,
          /below the required minimum of 1/,
        );
        return true;
      },
    );

    // Explicit --min-processed=0 overrides CI default
    const output = execFileSync(
      process.execPath,
      [cliPath, "sync", "--check", "--min-processed=0", tmpDir],
      {
        encoding: "utf-8",
        env: { ...process.env, CI: "true" },
      },
    );
    assert.match(output, /Processed: 0/);
    assert.match(output, /Errors: 0/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check passes on schema v2 theme with valid DTCG motion tokens", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-motion-"));
  try {
    const motionTheme = {
      schemaVersion: 2,
      metadata: {
        id: "motion-theme",
        name: "Motion Theme",
        description: "Theme with DTCG motion tokens",
        author: "Tester",
        version: "1.0.0",
        tags: ["dark"],
      },
      darkMode: true,
      adaptation: {},
      colorScheme: {
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        background: "#121212",
        onBackground: "#FFFFFF",
        surface: "#121212",
        onSurface: "#FFFFFF",
        outline: "#757575",
        error: "#CF6679",
        onError: "#000000",
        errorContainer: "#EF4444",
        onErrorContainer: "#FEF2F2",
      },
      motion: {
        $description: "DTCG motion token group",
        duration: { $type: "duration", $value: "200ms" },
        easing: { $type: "cubicBezier", $value: [0.2, 0.0, 0.0, 1.0] },
        reducedMotion: {
          duration: { $type: "duration", $value: "0ms" },
          easing: { $type: "cubicBezier", $value: [0.0, 0.0, 1.0, 1.0] },
        },
      },
    };
    const filePath = path.join(tmpDir, "motion-theme.json");
    fs.writeFileSync(filePath, JSON.stringify(motionTheme, null, 2), "utf-8");

    const output = execFileSync(
      process.execPath,
      [cliPath, "sync", "--check", filePath],
      { encoding: "utf-8" },
    );
    assert.match(output, /Errors: 0/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("CLI: sync --check fails on theme with invalid DTCG motion tokens", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ktheme-bad-motion-"));
  try {
    const badMotionTheme = {
      schemaVersion: 2,
      metadata: {
        id: "bad-motion-theme",
        name: "Bad Motion Theme",
        description: "Theme with malformed DTCG motion tokens",
        author: "Tester",
        version: "1.0.0",
        tags: ["dark"],
      },
      darkMode: true,
      adaptation: {},
      colorScheme: {
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        background: "#121212",
        onBackground: "#FFFFFF",
        surface: "#121212",
        onSurface: "#FFFFFF",
        outline: "#757575",
        error: "#CF6679",
        onError: "#000000",
        errorContainer: "#EF4444",
        onErrorContainer: "#FEF2F2",
      },
      motion: {
        duration: { $type: "duration", $value: "invalid" },
        easing: { $type: "cubicBezier", $value: [1.5, 0, 0.5, 1] },
      },
    };
    const filePath = path.join(tmpDir, "bad-motion-theme.json");
    fs.writeFileSync(
      filePath,
      JSON.stringify(badMotionTheme, null, 2),
      "utf-8",
    );

    assert.throws(
      () => {
        execFileSync(process.execPath, [cliPath, "sync", "--check", filePath], {
          encoding: "utf-8",
          stdio: "pipe",
        });
      },
      (err) => {
        assert.equal(err.status, 1);
        assert.match(err.stderr || err.stdout, /motion\.duration/);
        assert.match(err.stderr || err.stdout, /motion\.easing/);
        return true;
      },
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("Package exports: exposes programmatic API", async () => {
  const schemaPkg = await import(indexPath);
  assert.equal(typeof schemaPkg.syncSchemas, "function");
  assert.equal(typeof schemaPkg.migrateTheme, "function");
  assert.equal(schemaPkg.SCHEMA_VERSION, 2);
  assert.equal(typeof schemaPkg.ThemeEngine, "function");
  assert.equal(typeof schemaPkg.MotionASTTransformer, "function");
  assert.deepEqual(
    schemaPkg.STANDARD_EASING_COORDINATES.emphasized,
    [0.2, 0.0, 0.0, 1.0],
  );
});
