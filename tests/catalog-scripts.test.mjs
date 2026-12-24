import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const FIXTURE_ITEMS = [
  "scripts",
  "skills",
  "index.json",
  "catalog-version.json",
  "CNAME",
  "README.md",
  "CHANGELOG.md",
];

function makeFixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "catalog-scripts-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const item of FIXTURE_ITEMS) {
    cpSync(join(REPO_ROOT, item), join(dir, item), { recursive: true });
  }
  return dir;
}

function runNode(dir, script, env = {}) {
  return spawnSync(process.execPath, [join("scripts", script)], {
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, ...env },
  });
}

function git(dir, args) {
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "Catalog Test",
    GIT_AUTHOR_EMAIL: "catalog-test@example.invalid",
    GIT_COMMITTER_NAME: "Catalog Test",
    GIT_COMMITTER_EMAIL: "catalog-test@example.invalid",
  };
  const result = spawnSync("git", args, { cwd: dir, encoding: "utf8", env });
  if (result.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${result.stderr}`);
  }
  return result.stdout.trim();
}

function initGitFixture(t) {
  const dir = makeFixture(t);
  git(dir, ["init", "-q", "-b", "main"]);
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "base"]);
  return { dir, base: git(dir, ["rev-parse", "HEAD"]) };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("validate.mjs passes on a clean catalog fixture", (t) => {
  const dir = makeFixture(t);
  const result = runNode(dir, "validate.mjs");
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /Catalog validation passed/);
  assert.match(result.stdout, /README\.md skill versions match index\.json/);
  assert.match(result.stdout, /CHANGELOG\.md has a section for catalog version/);
});

test("validate.mjs rejects an unlisted file under skills/", (t) => {
  const dir = makeFixture(t);
  writeFileSync(
    join(dir, "skills", "code", "references", "orphan-note.md"),
    "# Orphan\n",
  );
  const result = runNode(dir, "validate.mjs");
  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    /every file under skills\/code\/ is listed in index\.json files/,
  );
  assert.match(result.stderr, /skills\/code\/references\/orphan-note\.md/);
});

test("validate.mjs rejects README version drift", (t) => {
  const dir = makeFixture(t);
  const index = JSON.parse(readFileSync(join(dir, "index.json"), "utf8"));
  const code = index.skills.find((entry) => entry.name === "code");
  const readmePath = join(dir, "README.md");
  let readme = readFileSync(readmePath, "utf8");
  const row = new RegExp(
    `^(\\| \`code\` \\| )${escapeRegExp(code.version)}( \\|)`,
    "m",
  );
  assert.match(readme, row);
  readme = readme.replace(row, "$19.9.9$2");
  writeFileSync(readmePath, readme);
  const result = runNode(dir, "validate.mjs");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /README\.md skill versions match index\.json/);
  assert.match(result.stderr, /code: README 9\.9\.9 != index\.json/);
});

test("validate.mjs rejects README +N ref marker drift", (t) => {
  const dir = makeFixture(t);
  const readmePath = join(dir, "README.md");
  let readme = readFileSync(readmePath, "utf8");
  const line = readme.match(/^\| `code` \| [^|]+ \| ([^|]+) \|.*$/m);
  assert.ok(line, "code row exists in README");
  const category = line[1].trim();
  assert.match(category, /\+1 ref/);
  readme = readme.replace(
    line[0],
    line[0].replace(category, category.replace(/\s*\+\d+ ref/, "")),
  );
  writeFileSync(readmePath, readme);
  const result = runNode(dir, "validate.mjs");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /README\.md \+N ref markers match listed support files/);
  assert.match(result.stderr, /code: 1 support file\(s\) listed, README marker absent/);
});

test("validate.mjs rejects README skill count drift", (t) => {
  const dir = makeFixture(t);
  const readmePath = join(dir, "README.md");
  let readme = readFileSync(readmePath, "utf8");
  assert.match(readme, /\d+ skills, organized in/);
  readme = readme.replace(/(\d+) skills, organized in/, "99 skills, organized in");
  writeFileSync(readmePath, readme);
  const result = runNode(dir, "validate.mjs");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /README\.md states the skill count/);
  assert.match(result.stderr, /README says 99, index\.json has \d+/);
});

test("validate.mjs requires a CHANGELOG section for catalog-version.json", (t) => {
  const dir = makeFixture(t);
  const version = JSON.parse(
    readFileSync(join(dir, "catalog-version.json"), "utf8"),
  ).version;
  const changelogPath = join(dir, "CHANGELOG.md");
  const changelog = readFileSync(changelogPath, "utf8");
  const heading = new RegExp(`^## \\[${escapeRegExp(version)}\\].*$`, "m");
  assert.match(changelog, heading);
  writeFileSync(
    changelogPath,
    changelog.replace(heading, "## [0.0.1] - 2000-01-01"),
  );
  const result = runNode(dir, "validate.mjs");
  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    new RegExp(`CHANGELOG\\.md has a section for catalog version ${escapeRegExp(version)}`),
  );
});

test("build-site.mjs builds the site and escapes HTML in descriptions", (t) => {
  const dir = makeFixture(t);
  const entryPath = join(dir, "skills", "code", "code.md");
  const lines = readFileSync(entryPath, "utf8").split("\n");
  const descriptionIndex = lines.findIndex((line) => line.startsWith("description: "));
  assert.notEqual(descriptionIndex, -1);
  lines[descriptionIndex] =
    "description: \"Test <img src=x onerror=alert(1)> & 'quoted' description\"";
  writeFileSync(entryPath, lines.join("\n"));

  const version = JSON.parse(
    readFileSync(join(dir, "catalog-version.json"), "utf8"),
  ).version;
  const skillCount = JSON.parse(
    readFileSync(join(dir, "index.json"), "utf8"),
  ).skills.length;
  const result = runNode(dir, "build-site.mjs");
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(
    result.stdout,
    new RegExp(`\\(${skillCount} skills, catalog ${escapeRegExp(version)}\\)`),
  );

  const html = readFileSync(join(dir, "_site", "catalogue.html"), "utf8");
  assert.ok(!html.includes("<img src=x onerror=alert(1)>"));
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.equal(
    readFileSync(join(dir, "_site", "CNAME"), "utf8").trim(),
    "skills.raulmoracode.com",
  );
  assert.ok(html.includes("https://skills.raulmoracode.com/"));
  assert.ok(readFileSync(join(dir, "_site", "index.json"), "utf8").includes("skill-authoring"));
  assert.ok(readFileSync(join(dir, "_site", "catalog-version.json"), "utf8").includes(version));
});

test("check-version-bump.mjs rejects a changed skill without a version bump", (t) => {
  const { dir, base } = initGitFixture(t);
  const entryPath = join(dir, "skills", "code", "code.md");
  writeFileSync(entryPath, `${readFileSync(entryPath, "utf8")}\n`);
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "change code without bump"]);
  const result = runNode(dir, "check-version-bump.mjs", { BASE_SHA: base });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /FAIL  code: files changed but version is still/);
});

test("check-version-bump.mjs requires catalog-version bump on inventory changes", (t) => {
  const { dir, base } = initGitFixture(t);
  const skillDir = join(dir, "skills", "example-skill");
  mkdirSync(skillDir);
  writeFileSync(
    join(skillDir, "example-skill.md"),
    "---\nname: example-skill\ndescription: \"Example.\"\n---\n## Composition\n\n```yaml\nrole: specialist\ndirect-invocation: yes\nsupport-limit: 0\nmax-depth: 0\nsupports: []\n```\n",
  );
  const indexPath = join(dir, "index.json");
  const index = JSON.parse(readFileSync(indexPath, "utf8"));
  index.skills.push({
    name: "example-skill",
    version: "1.0.0",
    files: ["example-skill.md"],
  });
  writeFileSync(indexPath, JSON.stringify(index, null, 2) + "\n");
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "add inventory skill"]);

  const failResult = runNode(dir, "check-version-bump.mjs", { BASE_SHA: base });
  assert.notEqual(failResult.status, 0);
  assert.match(
    failResult.stderr,
    /catalog skill inventory changed but catalog-version\.json is still/,
  );

  const versionPath = join(dir, "catalog-version.json");
  const version = JSON.parse(readFileSync(versionPath, "utf8")).version;
  const parts = version.split(".").map(Number);
  writeFileSync(
    versionPath,
    JSON.stringify({ version: `${parts[0]}.${parts[1]}.${parts[2] + 1}` }, null, 2) + "\n",
  );
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "bump catalog version for inventory"]);
  const passResult = runNode(dir, "check-version-bump.mjs", { BASE_SHA: base });
  assert.equal(passResult.status, 0, passResult.stdout + passResult.stderr);
  assert.match(passResult.stdout, /for inventory change/);
});

test("check-release-tag.mjs fails when the release tag is missing", (t) => {
  const { dir } = initGitFixture(t);
  const version = JSON.parse(
    readFileSync(join(dir, "catalog-version.json"), "utf8"),
  ).version;
  const result = runNode(dir, "check-release-tag.mjs");
  assert.notEqual(result.status, 0);
  assert.match(
    result.stderr,
    new RegExp(`release tag v${escapeRegExp(version)} exists`),
  );
});

test("check-release-tag.mjs passes when the tag matches and is an ancestor", (t) => {
  const { dir } = initGitFixture(t);
  const version = JSON.parse(
    readFileSync(join(dir, "catalog-version.json"), "utf8"),
  ).version;
  git(dir, ["tag", "-a", `v${version}`, "-m", `Catalog version ${version}`]);
  writeFileSync(join(dir, "note.txt"), "after release\n");
  git(dir, ["add", "-A"]);
  git(dir, ["commit", "-q", "-m", "after release"]);
  const result = runNode(dir, "check-release-tag.mjs");
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, new RegExp(`release tag v${escapeRegExp(version)} exists`));
  assert.match(result.stdout, /Release tag check passed/);
});
