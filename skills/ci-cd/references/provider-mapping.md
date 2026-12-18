# Provider mapping

Cross-provider vocabulary for CI/CD concepts. Read this when translating a pipeline
design between GitHub Actions, GitLab CI, CircleCI and Jenkins, or when reviewing a
pipeline in a provider other than the one you know. Feature names and syntax change;
verify exact syntax against the installed provider version's docs.

## Concept mapping

| Concept | GitHub Actions | GitLab CI/CD | CircleCI | Jenkins |
| --- | --- | --- | --- | --- |
| Pipeline definition | `.github/workflows/*.yml` | `.gitlab-ci.yml` | `.circleci/config.yml` | `Jenkinsfile` (declarative/scripted) |
| Trigger | `on:` (push, pull_request, schedule, workflow_dispatch) | `rules:`/`only:`/`except:`, schedules | `workflows:` filters, schedules | `triggers`, multibranch, webhooks |
| Job | `jobs.<id>` | job key | job key under `jobs:` | stage/agent step |
| Step/command | `steps:` (`uses`/`run`) | `script:` | `steps:` (`run`) | `sh`/`bat` steps |
| Dependency graph | `needs:` | `needs:`/`dependencies:` | `requires:` | `stage` order, `dependsOn` |
| Matrix | `strategy.matrix` | `parallel:matrix` | matrix parameters | matrix/axis or script loop |
| Reusable unit | reusable workflow / composite action | `include:` templates, `extends:` | reusable orb / executor | shared library |
| Cache | `actions/cache` | `cache:` | `save_cache`/`restore_cache` | plugin/workspace caching |
| Artifact | `actions/upload-artifact` / `download-artifact` | `artifacts:` | `store_artifacts`/`persist_to_workspace` | `archiveArtifacts`/`stash`/`unstash` |
| Concurrency | `concurrency:` | `resource_group:` | `concurrency` (or workflows) | `disableConcurrentBuilds()` |
| Secret store | Actions secrets / environments / OIDC | CI/CD variables / protected environments | Contexts / contexts with restricted use | Credentials bindings / vault |
| Environment approval | Protection rules / required reviewers | Protected environments / deployment approvals | Restricted contexts / approval jobs | Input step / manual approval |
| Required status checks | Branch protection / rulesets | Protected branches / merge checks | Branch protection (via VCS) | Branch protection + job gating |
| Runner label | `runs-on:` | `tags:` | `resource_class:`/executor | agent labels |
| Timeout | `timeout-minutes` | `timeout:` | `no_output_timeout` | `timeout()` |
| Post-deploy hook | `deployment` / environment URL | `environment:` with `on_stop` | deploy job | pipeline stage |

## Portability guidance

- Design against concepts (gates, artifacts, environments, least privilege), then map
  to provider syntax; do not copy YAML between providers.
- Pin third-party components in every provider: GitHub actions by commit SHA, GitLab
  includes by ref/SHA, CircleCI orbs by exact version, Jenkins plugins by version.
- Re-check cache semantics: keys, restore order, whether cache can be written by PRs,
  and whether secrets can leak into cache.
- Re-check trigger security: fork PR secrets, protected branch restrictions and
  `pull_request_target`-style pitfalls differ per provider.
- Verify runner image/tool versions: hosted images update; pin containers/toolchains
  where reproducibility matters.
- Required checks live in the VCS/branch-protection layer, not only in the YAML; ensure
  the provider's required status names match actual job names/contexts.
- Never assume a provider feature exists at a given version; check compatibility or
  implement the gate outside the provider (script plus required check).
