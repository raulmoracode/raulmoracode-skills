# Artifact inspection commands

Read-only or disposable-directory commands for inspecting what a build produced. Use
whichever tools the environment has; if a tool is missing, report that the inspection
was not performed rather than guessing the artifact's contents. Never execute an
artifact or run its code to find out what it is.

## Identity and digests

```sh
sha256sum <artifact>          # GNU coreutils
shasum -a 256 <artifact>      # macOS
openssl dgst -sha256 <artifact>
stat -f '%N %z bytes' <artifact> 2>/dev/null || stat -c '%n %s bytes' <artifact>
```

Record the digest next to the claimed revision and producing job. A tag, filename or
branch is not an identity.

## Archives: tar, zip, wheel, gem

```sh
# List without extracting
tar -tvf <archive.tar>
unzip -l <archive.zip>
python3 -m zipfile -l <package.whl>
gem contents --show-install-dir <gem> 2>/dev/null || tar -tf <file.gem>

# Extract only in a disposable directory, never inside the repository
tmp=$(mktemp -d)
tar -xf <archive.tar> -C "$tmp"
unzip -q <archive.zip> -d "$tmp"
# Inspect, then remove the temp dir
rm -rf "$tmp"
```

Check for: expected entry points and bin executables, license/notice files, missing
files due to ignore rules, empty directories stripped by archives, symlink targets that
escape the archive, file permissions (executable bits), absolute paths and case-only
name collisions.

For Python wheels, inspect metadata and record files:

```sh
python3 -m zipfile -l dist/<package>.whl
unzip -p dist/<package>.whl '<dist-info>/METADATA' | head -60
unzip -p dist/<package>.whl '<dist-info>/RECORD' | head -40
```

## Container images and OCI artifacts

Prefer registry/manifest inspection before pulling or running:

```sh
skopeo inspect --raw docker://<registry>/<repo>:<tag> | head -80
docker buildx imagetools inspect <image>       # if available
crane manifest <image>                         # if available
```

When a local archive or image exists:

```sh
docker save <image> -o /tmp/image.tar
tar -tf /tmp/image.tar | head -50
# Extract manifest.json, config json and layer tar files only in a temp dir
tag=$(mktemp -d)
tar -xf /tmp/image.tar -C "$tag"
# Read the config (history/build args) and list each layer; never assume deletion
# in a later layer removed bytes from an earlier layer.
tar -tvf "$tag"/<layer-file>.tar | head -100
```

Look for: revision labels from another build, stale base layers, secrets or build
arguments recorded in config/history, files deleted in a later layer but still present
in an earlier one, and ENTRYPOINT/CMD pointing at files the image does not contain.

## SBOM and provenance

Run the project's configured SBOM/provenance tool when present; otherwise use an
available tool conditionally and record its version:

```sh
syft <artifact> -o table            # if installed
syft <artifact> -o cyclonedx-json > /tmp/sbom.json
grype sbom:/tmp/sbom.json           # if installed; interpret as scanner output
cosign verify <image>               # if signed and tool available
```

A signature says who signed; a checksum beside the artifact checks transfer integrity;
neither proves the contents match the source revision. Report what each check covers.

## Binaries and shared libraries

```sh
file <binary>
readelf -h -d -s <binary>   # Linux ELF headers, dynamic deps, symbols
ldd <binary>                # runtime linkage; do not run on untrusted binaries
nm -C <binary> | head       # Linux symbols (if not stripped)
objdump -p <binary> | head  # imports/exports
otool -L <binary>           # macOS
strings -n 8 <binary> | head -40   # inspect only; strings can be noisy
```

Do not execute an untrusted binary to see what it links to. A debug or stripped
difference between claimed and actual build affects later inspection; record it.

## Reproducibility comparison sketch

```sh
# Build from the tagged revision in a clean checkout with the recorded toolchain
git worktree add /tmp/repro <revision>
(cd /tmp/repro && <recorded build command>)
sha256sum /tmp/repro/<output> <published-artifact>
# If digests differ, inspect differences in a temp dir; classify metadata vs content
```

Report the level actually reached: byte-identical, identical contents with metadata
differences (timestamps, archive ordering, paths), or not reproducible with the reason.

## Report checklist

- [ ] Artifact digest, size and claimed revision recorded.
- [ ] Listing covered all expected consumer files and entry points.
- [ ] Permissions, symlinks, paths and unwanted files checked.
- [ ] Image layers inspected with awareness that deletions do not remove earlier layers.
- [ ] Rebuild comparison attempts and their actual outcome stated.
- [ ] Tools that were unavailable reported as not run.
