# License and provenance review

Lookup checklist and evidence sources for license obligations, provenance and release
integrity under `dependency-audit`. Read this in addition to reading the actual license
files recovered from the resolved tree.

## License obligations matrix

| License family | Distribution obligations | Compatibility watch-outs |
| --- | --- | --- |
| MIT / BSD / ISC / Apache-2.0 | Keep copyright + license notice; Apache-2.0 also patent grant and NOTICE handling | Apache-2.0 patent retaliation; NOTICE contents when redistributing |
| MPL-2.0 / EPL-2.0 | File-level copyleft: source of modified covered files + license notice | Keep boundary between covered and proprietary files clear |
| LGPL-2.1/3.0 | Dynamic linking usually allowed with notice/source offer; static linking/relink requirements | Bundling into single binary, modifying library, and relinking rules |
| GPL-2.0/3.0, AGPL-3.0 | Strong copyleft: distributing combined work triggers source availability under GPL; AGPL adds network-use trigger | Linking model, plugin boundaries, server-side deployment of AGPL |
| SSPL / BUSL / proprietary / custom "source available" | Read the exact terms; often not OSI-approved and have use/scale/field restrictions | Production/commercial use, benchmarking, redistribution |
| Dual-licensed | Choose the license that fits distribution and record choice | Attribution/notice still required for chosen license |
| Public domain / CC0 / Unlicense | No attribution required (jurisdiction caveats) | Verify license text actually present |

This is a starting map, not legal advice; when a license is ambiguous or high-risk
(e.g., AGPL in a distributed client, SSPL in a service), report the exact clause and
recommend owner/legal review rather than deciding alone.

## Evidence to collect per package

- License identifier and full license text from the resolved package (not only
  registry metadata); `LICENSE*`, `COPYING*`, `NOTICE*`, package manifest license field.
- Copyright holder and year; NOTICE file contents for Apache-2.0.
- Source origin: registry URL, repository URL, publisher/owner; whether it matches
  package metadata and lockfile integrity.
- Whether package is vendored, bundled, dynamically linked, or a build/test-only tool
  (obligations differ by distribution form).
- Modifications made locally (triggers copyleft/source obligations for modified files).
- Transitive package licenses not visible from the top-level manifest.
- Lockfile integrity hashes, signatures/attestations (npm provenance, sigstore,
  SLSA), and whether artifacts were built from the claimed source repo.

## Provenance red flags

- Unpinned or mutable selectors (dist-tags/ranges), git URLs or unexplained forks.
- Publisher/namespace close to a popular package (typosquat), sudden ownership change,
  new maintainer publishing a major rewrite.
- Install scripts/postinstall with network access or unexplained binaries.
- Version published shortly after a compromising event or with mismatched repository
  link; missing integrity hash in lockfile; unsigned/attested artifact when registry
  supports provenance.
- Tarball contents differing from source repository (unexpected bundled files, extra
  binaries, generated code not in repo).
- Dependency with no release history, no issue activity, or deprecated package still
  relied on transitively.

## Decision record per dependency

```text
Package | Resolved version | License(s) | Distribution role | Provenance evidence |
Maintenance signal | Advisories/reachability | Decision (keep/pin/upgrade/replace/remove/accept)
| Reason | Owner | Review date
```

An acceptance with no owner/reason/expiry is not a decision. A clean registry license
label without reading the package's license file is not evidence.
