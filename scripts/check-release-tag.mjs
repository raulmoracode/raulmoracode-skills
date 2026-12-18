#!/usr/bin/env node
/**
 * Verifies the catalog release tag policy:
 *   - a tag `v<catalog-version>` exists;
 *   - the tagged commit's catalog-version.json matches catalog-version.json;
 *   - the tag is an ancestor of HEAD.
 *
 * Zero dependencies. Run with: node scripts/check-release-tag.mjs
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function fail(message, detail) {
  console.error(`FAIL  ${message}`);
  if (detail !== undefined) console.error(`      ${detail}`);
  console.error("\nRelease tag check FAILED.");
  process.exit(1);
}

function git(...args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

let version;
try {
  version = JSON.parse(readFileSync(join(ROOT, "catalog-version.json"), "utf8")).version;
} catch (error) {
  fail("cannot read/parse catalog-version.json", error.message);
}
if (typeof version !== "string" || !SEMVER_RE.test(version)) {
  fail(
    "catalog-version.json version is a semver string",
    `found ${JSON.stringify(version)}`,
  );
}

const tag = `v${version}`;
let tagCommit;
try {
  tagCommit = git("rev-parse", "--verify", "--quiet", `refs/tags/${tag}^{commit}`);
} catch {
  fail(
    `release tag ${tag} exists`,
    `create it at the release commit (e.g. git tag -a ${tag} -m "Catalog version ${version}" && git push origin ${tag})`,
  );
}

let tagVersion;
try {
  tagVersion = JSON.parse(git("show", `${tag}:catalog-version.json`)).version;
} catch (error) {
  fail(`release tag ${tag} contains a readable catalog-version.json`, error.message);
}
if (tagVersion !== version) {
  fail(
    `release tag ${tag} matches catalog-version.json`,
    `tag points to a commit whose catalog-version.json is ${JSON.stringify(tagVersion)}, expected ${JSON.stringify(version)}`,
  );
}

try {
  git("merge-base", "--is-ancestor", tagCommit, "HEAD");
} catch {
  fail(
    `release tag ${tag} is an ancestor of HEAD`,
    `tag commit ${tagCommit.slice(0, 12)} is not contained in HEAD`,
  );
}

console.log(`ok    release tag ${tag} exists (${tagCommit.slice(0, 12)}) and is an ancestor of HEAD`);
console.log("ok    tagged catalog-version.json matches the current catalog version");
console.log("\nRelease tag check passed.");
