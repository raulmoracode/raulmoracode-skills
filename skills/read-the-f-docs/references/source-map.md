# Source map

Where to find authoritative behavior for common technologies, and how to make the
source version-specific. Read this when starting a `read-the-f-docs` lookup. Use the
repository's installed version first; preference order: shipped package/docs → official
versioned reference → official latest page (only if version matches) → source types.

## General procedure per technology

1. Find the installed version from the lockfile, manifest or `--version`.
2. Open the reference for that exact version (URL may need version selector).
3. Read the reference section for signatures, defaults, errors and limits.
4. Cross-check against type definitions/stubs or source in the installed package.
5. Note the version and date beside the claim; if only latest docs exist, say the
   project's version is unverified.

## Languages and runtimes

| Technology | Authoritative source | Version pin check |
| --- | --- | --- |
| TypeScript / JavaScript | TypeScript handbook and release notes for target version; `@types`/bundled `.d.ts`; ECMAScript spec (TC39) | `tsconfig.json`, installed `typescript`, `package.json` / lockfile |
| Node.js | Official docs with version switcher; release notes / changelog | `.nvmrc`, `engines`, `node --version` |
| Python | Docs for the installed minor version; PEPs for language changes; `inspect.signature` on installed package | `.python-version`, `pyproject.toml`, lockfile |
| Go | `pkg.go.dev` for the module version; Go language spec and release notes | `go.mod`, `go version` |
| Rust | `docs.rs` for exact crate version; std docs for toolchain version; `Cargo.lock` | `rust-toolchain.toml`, `cargo --version` |
| Java/Kotlin | Official JDK docs for version; library Javadoc for artifact version; Maven/Gradle lockfiles | `java -version`, build files |
| C/C++ | Standard documents (C/C++ ISO drafts), compiler documentation for version/flags, man pages on target OS | Compiler `--version`, build config |

## Frameworks and libraries

- Read the versioned API reference from the framework's official docs site; check the
  version selector matches the lockfile, not the latest docs.
- Confirm type definitions or source in `node_modules`/site-packages/vendor match the
  documented API. When code and docs disagree, the shipped artifact defines behavior;
  report the doc discrepancy.
- For defaults and error behavior, read the reference page rather than tutorials.
- Use migration guides and changelogs for deprecated/removed API between the installed
  and target version.

## CLI tools and build systems

```sh
<tool> --version
<tool> <subcommand> --help
<tool> help <subcommand>
man <tool>
```

Prefer help output for the installed tool over a web page. For flags, environment
variables and config precedence, read the tool's configuration reference; test a
minimal invocation in a temp directory when cheap.

## Protocols, databases and platforms

| Surface | Authoritative source | Check |
| --- | --- | --- |
| HTTP / REST | RFCs (e.g. 9110), framework and server docs for version | Server/client versions, behavior tests |
| Databases | Vendor docs for the deployed engine version; `SELECT version();` | Migration lockfiles, server version |
| Cloud providers | Provider API reference pinned to API version/date; service quotas pages | CLI/SDK version, API version header |
| Browsers / web platform | MDN and web-platform specs; Baseline status where relevant | Target browsers from project config |
| Container/runtime | OCI specs, runtime and base-image docs | Image digest/tag, `docker --version` |
| OS/kernel | Man pages and vendor docs for the exact OS/kernel | `uname -a`, distro version |

## Version-specific pitfalls

- "Latest" documentation may describe behavior not present in the installed version.
- A blog or AI-generated answer is a lead, not a source; confirm in official docs or
  installed code.
- Generated types or stubs can lag the runtime; check the package version they came
  from.
- A default value changed in a minor release; never assume defaults are stable without
  checking the target version's notes.
- Platform behavior can differ by OS/architecture; record the environment where a
  behavior was observed.
- If the version cannot be determined, report the fact as unverified instead of
  quoting another version's behavior as current.
