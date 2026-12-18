# Configuration contract

Template for one configuration surface. Read this under
`configuration-management` when adding, changing or auditing keys, environment
variables, flags or defaults. Keep one authoritative contract per service/library so
documentation, manifests and validation cannot disagree.

## Contract table

| Field | Meaning | Example |
| --- | --- | --- |
| Key | Canonical name (env/file/CLI form if aliases exist) | `DATABASE_URL`, `server.port` |
| Type | String/int/bool/duration/URL/enum/path/list | integer seconds |
| Required | Fails startup when missing? | yes/no |
| Default | Value when unset; where the default lives in code | `8080` (`config/defaults.ts`) |
| Allowed values | Enum/range/pattern | `1..65535`, `development\|production` |
| Source(s) | Where it may be set, in precedence order | env → config file → CLI flag |
| Secret | Must come from secret store; never logged/committed | yes/no |
| Validation | When and by whom validated; error message behavior | startup, fail fast with key name |
| Scope | Per process/tenant/environment | per service instance |
| Owner | Team/module that answers changes | platform team |
| Deprecation | Replaced by, removal version/date | renamed to `X` in v1.4, remove v2.0 |

## Precedence matrix

Document resolution order explicitly (highest wins):

```text
CLI flag > environment variable > project/user config file > built-in default
```

- State how empty string, `0`, `false` and unset differ for each type.
- State what happens when multiple sources set conflicting values (override, warn or
  fail).
- Identify which source is visible in logs/startup summary (masked values).
- For serverless/containers, list which sources exist in each environment; do not assume
  a local `.env` exists in production.

## Example contract entry

```text
Key: PORT
Type: integer (1..65535)
Required: no
Default: 8080 (src/config/defaults.ts)
Sources: PORT env var > PORT in config file > default
Secret: no
Validation: startup; invalid or empty value fails fast naming PORT (empty treated as unset)
Owner: platform
Deprecation: none
```

## Rules

- **One authority:** types/defaults/validation live in code schema; docs reference it
  or are generated. Examples in README must match the schema.
- **Fail fast:** invalid config stops startup with the key name and reason; no silent
  fallback to a dangerous default (e.g., auth disabled).
- **Secrets are references:** config holds env var/secret path names; `.env.example`
  lists names with placeholders, never real values. Secrets are never logged or
  returned in errors.
- **Environment-specific values never baked into artifacts:** images/packages carry
  defaults only; deployments inject environment values.
- **Deprecation:** support old and new key during a migration window, warn on old key
  with replacement, document removal in changelog; then remove and test.
- **Test matrix:** test unset, empty, explicit valid, invalid, precedence conflicts,
  and secret redaction.

## Audit checklist

- [ ] Every key used in code appears in the contract and every contract key is used.
- [ ] `.env.example`, deployment manifests, docs and schema agree with the contract.
- [ ] Required/secret values fail loudly when missing; no insecure defaults.
- [ ] Empty/missing/false/zero semantics are tested and documented.
- [ ] Precedence and override behavior is explicit and tested.
- [ ] No secrets or personal data in logs, error messages, examples or committed files.
- [ ] Deprecated keys state migration path and removal target.
