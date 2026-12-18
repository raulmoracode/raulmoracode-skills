#!/usr/bin/env node
/**
 * Version-bump guard for pull requests.
 *
 * For every skill whose files changed versus the PR base (equivalent to
 * `git diff <base>...HEAD --name-only -- skills/<name>/`), the skill's
 * `version` in index.json must differ from the version at the base commit.
 * OpenCode only re-downloads a skill when its version changes, so forgetting
 * the bump silently ships stale content to every consumer.
 *
 * It also requires `catalog-version.json` to change when the skill inventory
 * (names in `index.json`) differs from the base, so catalog contract changes
 * are reflected in the published catalog version.
 *
 * Environment, in priority order:
 *   BASE_SHA  an explicit commit to compare against. Set from github.event.before
 *             so the guard also covers a push straight to a protected branch,
 *             where the pull_request workflow never runs.
 *   BASE_REF  base branch name (default: "main"); compared as origin/<BASE_REF>
 *
 * On a branch's first push BASE_SHA is all zeroes. That means there is nothing to
 * compare against, so the run is skipped rather than failed.
 *
 * Zero dependencies. Run with:
 *   node scripts/check-version-bump.mjs                    # BASE_REF=main
 *   BASE_REF=main node scripts/check-version-bump.mjs      # pull request
 *   BASE_SHA=<sha> node scripts/check-version-bump.mjs     # push
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BASE_REF = process.env.BASE_REF ?? "main";
const BASE_SHA = process.env.BASE_SHA ?? "";
const ALL_ZEROES = /^0+$/.test(BASE_SHA);
const HAS_EXPLICIT_BASE = BASE_SHA.length > 0 && !ALL_ZEROES;
const BASE = HAS_EXPLICIT_BASE ? BASE_SHA : `origin/${BASE_REF}`;

function git(...args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
}

function suggestBump(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version ?? "");
  if (match) return `${match[1]}.${match[2]}.${Number(match[3]) + 1}`;
  return `${version ?? "x.y.z"}-next`;
}

if (ALL_ZEROES) {
  console.log(
    "info  BASE_SHA is all zeroes (first push to this branch); nothing to compare against.",
  );
  process.exit(0);
}

try {
  git("rev-parse", "--verify", "--quiet", `${BASE}^{commit}`);
} catch {
  const hint = HAS_EXPLICIT_BASE
    ? "It must exist in this checkout; actions/checkout needs fetch-depth: 0."
    : `Fetch it first (e.g. git fetch origin ${BASE_REF}).`;
  console.error(`FAIL  base ${BASE} not found. ${hint}`);
  process.exit(1);
}

let currentCatalog;
try {
  currentCatalog = JSON.parse(readFileSync(join(ROOT, "index.json"), "utf8"));
} catch (error) {
  console.error(`FAIL  cannot read/parse index.json: ${error.message}`);
  process.exit(1);
}

const currentVersions = new Map();
for (const skill of currentCatalog.skills ?? []) {
  if (typeof skill?.name === "string") currentVersions.set(skill.name, skill.version);
}

const baseVersions = new Map();
let baseRaw = null;
try {
  baseRaw = git("show", `${BASE}:index.json`);
} catch {
  console.warn(`warning: index.json not found at ${BASE}; treating every skill as new`);
}
if (baseRaw !== null) {
  let baseCatalog;
  try {
    baseCatalog = JSON.parse(baseRaw);
  } catch (error) {
    console.error(`FAIL  index.json at ${BASE} is not valid JSON: ${error.message}`);
    process.exit(1);
  }
  for (const skill of baseCatalog.skills ?? []) {
    if (typeof skill?.name === "string") baseVersions.set(skill.name, skill.version);
  }
}

let currentCatalogVersion = null;
try {
  currentCatalogVersion = JSON.parse(
    readFileSync(join(ROOT, "catalog-version.json"), "utf8"),
  ).version;
} catch (error) {
  console.error(`FAIL  cannot read/parse catalog-version.json: ${error.message}`);
  process.exit(1);
}
if (typeof currentCatalogVersion !== "string" || currentCatalogVersion.length === 0) {
  console.error("FAIL  catalog-version.json has no version string");
  process.exit(1);
}

let baseCatalogVersion = null;
let baseVersionRaw = null;
try {
  baseVersionRaw = git("show", `${BASE}:catalog-version.json`);
} catch {
  console.warn(
    `warning: catalog-version.json not found at ${BASE}; skipping catalog-version check`,
  );
}
if (baseVersionRaw !== null) {
  let parsedBaseVersion;
  try {
    parsedBaseVersion = JSON.parse(baseVersionRaw);
  } catch (error) {
    console.error(
      `FAIL  catalog-version.json at ${BASE} is not valid JSON: ${error.message}`,
    );
    process.exit(1);
  }
  if (
    typeof parsedBaseVersion?.version !== "string" ||
    parsedBaseVersion.version.length === 0
  ) {
    console.error(`FAIL  catalog-version.json at ${BASE} has no version string`);
    process.exit(1);
  }
  baseCatalogVersion = parsedBaseVersion.version;
}

let failed = false;
if (baseRaw !== null && baseCatalogVersion !== null) {
  const currentNames = [...currentVersions.keys()].sort();
  const baseNames = [...baseVersions.keys()].sort();
  const inventoryChanged =
    currentNames.length !== baseNames.length ||
    currentNames.some((name, index) => name !== baseNames[index]);
  if (inventoryChanged) {
    if (baseCatalogVersion === currentCatalogVersion) {
      console.error(
        `FAIL  catalog skill inventory changed but catalog-version.json is still ${currentCatalogVersion}.`,
      );
      console.error(
        `      Bump "version" in catalog-version.json (e.g. to ${suggestBump(currentCatalogVersion)}) when the skill inventory changes.`,
      );
      failed = true;
    } else {
      console.log(
        `ok    catalog-version.json: version ${baseCatalogVersion} -> ${currentCatalogVersion} for inventory change`,
      );
    }
  } else {
    console.log(
      `info  catalog skill inventory unchanged versus ${BASE}; catalog-version.json stays ${currentCatalogVersion}`,
    );
  }
}

const diffOutput = git("diff", "--name-only", `${BASE}...HEAD`, "--", "skills/");
const changedSkills = new Set();
for (const line of diffOutput.split("\n")) {
  const match = line.match(/^skills\/([^/]+)\//);
  if (match) changedSkills.add(match[1]);
}

if (changedSkills.size === 0) {
  console.log(`No skill files changed versus ${BASE}; nothing else to check.`);
  if (failed) {
    console.error("\nVersion-bump guard FAILED.");
    process.exit(1);
  }
  process.exit(0);
}

for (const name of [...changedSkills].sort()) {
  const baseVersion = baseVersions.get(name);
  const currentVersion = currentVersions.get(name);

  if (currentVersion === undefined) {
    if (baseVersion === undefined) {
      console.error(
        `FAIL  ${name}: skill files changed but the skill is not listed in index.json`,
      );
      failed = true;
    } else {
      console.log(
        `info  ${name}: removed from the catalog (was ${baseVersion} at base); skipping version check`,
      );
    }
    continue;
  }

  if (baseVersion === undefined) {
    console.log(`ok    ${name}: new skill at version ${currentVersion}; no bump required`);
    continue;
  }

  if (baseVersion === currentVersion) {
    console.error(
      `FAIL  ${name}: files changed but version is still ${currentVersion}.`,
    );
    console.error(
      `      Bump "version" in index.json (e.g. to ${suggestBump(currentVersion)}) so OpenCode re-downloads the skill.`,
    );
    failed = true;
  } else {
    console.log(`ok    ${name}: version ${baseVersion} -> ${currentVersion}`);
  }
}

if (failed) {
  console.error("\nVersion-bump guard FAILED.");
  process.exit(1);
}
console.log("\nVersion-bump guard passed.");
