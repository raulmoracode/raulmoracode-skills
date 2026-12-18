# Low-level tooling map

Choose tools by the layer under investigation. Read this under `low-level-engineering`
when descending below application source: memory faults, runtime stalls, generated code,
linkage, syscalls or device behavior. Use installed tools; report missing tools rather
than installing unpinned binaries, and never run destructive probes on production.

## Layer → tool

| Layer / symptom | Linux | macOS | Cross-platform / notes |
| --- | --- | --- | --- |
| Crash / core dump / stack | `gdb`, `lldb`, `coredumpctl`; distro debuginfod for symbols | `lldb`, Console crash reports | Match exact binary + symbols; ASLR addresses vary per run |
| Memory errors (UAF, overflow) | ASan/UBSan/MSan/TSan builds (compiler `-fsanitize=`) | Same compiler sanitizers | Sanitizer overhead changes timing; reproduction first, then optimize |
| Memory leak / growth | `valgrind --tool=massif`, heaptrack, `eBPF`/`bcc` if available, ASan leak sanitizer | `leaks`, Instruments Allocations | Heap retainer paths vs allocation counts |
| CPU hot spots | `perf record`/`perf report`, `perf stat`, `flamescope` | Instruments Time Profiler, `sample`, `xctrace` | Sampling frequency and missing symbols noted |
| Off-CPU / blocking | `perf sched`, off-CPU flames, `strace -T` | Instruments Thread States | Wall-clock vs on-CPU difference is evidence |
| Syscalls / kernel interface | `strace -f -T -c`, `bpftrace` (if available) | `dtruss` (SIP constraints), Instruments Syscalls | Filter by process/pid; note container namespaces |
| Scheduler / contention | `perf lock`, `perf sched latency`, `/proc` pressure stats | `sample`, `spindump` | Container cgroup limits and CPU quotas matter |
| GC/JIT | Runtime flags (`-Xlog:gc*`, `--trace-gc`, `GODEBUG=gctrace=1`), JFR, async-profiler | same | Pauses vs throughput; attach to representative load |
| Codegen / ABI | `objdump -d`, `readelf -h -S -d -s`, `nm -C`, `ldd`, `file` | `otool -L -tV`, `nm`, `lipo`, `vmmap` | Compiler/flag version must match production build |
| Dynamic linkage | `LD_DEBUG=libs` (glibc), `ldd`, `readelf -d` | `DYLD_PRINT_LIBRARIES=1` | Versioned symbols and search path (`rpath`) |
| Device/GPU | Vendor profilers (Nsight, Radeon), counters via runtime APIs | Instruments GPU/Metal tools | Driver/firmware version part of finding |
| Storage/filesystem | `iostat`, `blktrace`, `/proc` pressure, `strace` file ops | `fs_usage`, Instruments I/O | Separate page-cache effects from device latency |

## What each evidence class proves

- **Counter / instruction count:** proves work happened on that run/build for that input.
- **Sampling frame:** attributes time probabilistically; skewed by inlining/symbols.
- **Sanitizer report:** concrete invalid access/UB at reported frame; rebuild with exact
  production flags before claiming production-only behavior.
- **Disassembly:** shows emitted instructions for that binary; does not prove they are
  the expensive ones without a profile/counter.
- **Discriminating experiment:** one variable changed with prediction stated in advance;
  the strongest evidence. Counterexample still bounds the mechanism.

## Build-matching checklist

- [ ] Compiler/runtime version, optimization level, flags, target triple/architecture,
      and linked library versions recorded from the build that produced the failure.
- [ ] Symbols/debug files available for that exact binary (not a newer build).
- [ ] Core/probe environment: kernel, container/cgroup limits, CPU/GPU model, driver
      version recorded.
- [ ] A minimal reproduction with identical flags exists before comparing builds.
- [ ] Probe instrumentation is clearly temporary and removed from final diff.

## Reporting

State mechanism, measurement, versions bounding it, alternatives already ruled out,
and what remains unproven with the probe that would close it. Do not present a plausible
story as a confirmed mechanism; label inference explicitly.
