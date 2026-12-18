# Drift surfaces

Expanded sweep triggers for `mom-always-say-the-same`. Read this when a change alters
an interface, default, configuration key, error text, schema or public behavior and you
need to find every artifact that now says something false. The table is a minimum, not
a maximum: search for the literal old value, symbol, flag, wording or shape.

## Sweep trigger table

| The change | Must be checked |
| --- | --- |
| Function signature, parameters, return type | Docstring, README snippets, API docs, every example that calls it, generated type output |
| Renamed or moved symbol | Imports, call sites, tests, comments, docs, config, re-export lists, package entry points |
| Changed default value | README, config reference, `.env.example`, schema, CLI help text, fixtures assuming the old one |
| Config key added, renamed or removed | Config reference, `.env.example`, JSON schema, deployment manifests, `docker-compose`, CI workflow, samples |
| New or changed CLI flag | `--help` text, README usage, shell completions, scripts shown in docs, man pages |
| Public API response or field | API docs, OpenAPI/schema, client types, example payloads, frontend consumers, changelog entry |
| Changed error message or wording | User docs, runbooks, alert rules matching text, translations, screenshots, tests asserting message |
| New or renamed environment variable | `.env.example`, deployment config, container definitions, local-setup docs, CI secrets documentation |
| Schema or migration | Schema docs, seed data, queries and dashboards, migration notes, ERD/diagrams |
| Behavior or performance change | Benchmark claims, README performance sections, architecture notes, capacity assumptions, SLAs |
| Auth, permissions or trust boundary change | `SECURITY.md`, threat model docs, permission tables, audit-log docs, support runbooks |
| New or removed route/handler | Router/tests, OpenAPI docs, navigation links, sitemap, README feature list, analytics event docs |
| Package metadata or version change | `package.json`/manifest description, README badge, changelog, install instructions, Docker tags |
| File layout or directory move | Import paths, build config, CI path filters, CODEOWNERS, docs links, ignore files |
| Dependency swap or upgrade | README credits/stack, lockfile, license notices, API usage examples, migration notes |
| Removed feature or command | Docs pages, README claims, CLI help, examples, screenshots, changelog deprecation note |
| License or contributor policy change | `LICENSE`, `NOTICE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, package metadata |
| Test or build command change | `AGENTS.md`, `CONTRIBUTING.md`, README quick start, CI workflows, task runner configs |
| Configuration precedence change | Config reference, deployment runbooks, example configs, setup docs, user-facing troubleshooting |
| Generated code or schema change | Generated outputs and checksums, docs generated from it; regenerate instead of hand-editing |
| External link or service endpoint change | Docs links, README links, `.env.example`, API client config, status/monitoring docs |

## Places drift hides

- **Comments next to code** that assert an invariant, old name or old default; grep
  without restricting to Markdown files.
- **Examples that are not executed** by CI; verify them literally or generate them from
  the real interface.
- **Generated files** (types, API docs, CLI reference, schema dumps) edited by hand
  instead of regenerated.
- **Templates and fixtures**: seed data, sample `.env`, CI matrix, Docker files,
  snapshot tests, mock servers, issue/PR examples.
- **Operational prose**: runbooks, dashboards/alerts, on-call docs, release checklists.
- **Translations and screenshots** that repeat the old UI wording or flow.

## One authoritative home

For each fact, identify one source and make other appearances derive from it (generate)
or point at it (link). Typical authorities:

| Fact | Likely authority | Other surfaces derive or link |
| --- | --- | --- |
| Function/API shape | Type signature or schema | Docs, client types, examples |
| Config keys and defaults | Config schema/loader | README, `.env.example`, deployment manifests |
| CLI flags and help | CLI option definitions / `--help` | README usage, completions, docs |
| Version | manifest/tag | Badges, changelog heading, install docs |
| Error codes | Error enum/contract | API docs, client types, runbook references |
| Data model | Schema/migrations | ERD, queries, seed fixtures, docs |

If the same fact is maintained by hand in two places, record which one is authoritative
and note the drift risk.

## Sweep procedure

1. Name the claims the change made false, in literal terms.
2. Search for each old literal across the repository (code comments included).
3. Read each hit and decide: generated (regenerate), authority (update once), derived
   (update or link), outside current scope (report, do not edit).
4. Follow changed instructions literally as a new user would; fix broken steps.
5. Record what was updated and any found-but-out-of-scope drift in the final report.
