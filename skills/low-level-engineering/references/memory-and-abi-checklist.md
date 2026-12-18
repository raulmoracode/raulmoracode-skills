# Memory and ABI checklist

Checklist for low-level investigations involving memory layout, ownership, calling
conventions and generated code. Read this under `low-level-engineering` before
attributing behavior to a runtime, compiler or architecture. Pair each item with a
measurement; it is a prompt for what to verify, not evidence by itself.

## Memory layout and ownership

- [ ] Struct/class sizes, alignment and padding verified for the target architecture
      (`sizeof`, offsetof/`offsetof`-equivalent, compiler dump or disassembly). Check
      packing pragmas and ABI variations by OS/architecture.
- [ ] Allocation/free ownership is defined at every boundary: who allocates, who frees,
      which allocator (system vs custom), cross-library allocator mismatch.
- [ ] Lifetime and aliasing: use-after-free, double free, reference escape from scope,
      self-referential pointers after move/copy, slices referencing freed buffers.
- [ ] Undefined behavior checked (signed overflow, out-of-bounds, invalid shift, strict
      aliasing, uninitialized reads) with sanitizers before blaming codegen.
- [ ] Alignment guarantees respected; packed/unaligned access paths; atomic alignment
      and false-sharing of adjacent fields.
- [ ] Stack vs heap: recursion depth/stack limit, large stack frames, VLAs, thread stack
      sizes, guard pages in container.
- [ ] Integer widths and signedness at boundaries (size_t vs int, truncation on cast,
      endianness when serializing, struct serialization without explicit layout).
- [ ] Allocator behavior: fragmentation, arena growth, relocation in moving GCs, object
      finalizers holding references.

## Calling convention and ABI

- [ ] Foreign function boundaries (C ABI, FFI, plugins, JNI): argument order/types,
      return-value handling, struct-by-value rules, calling convention attributes.
- [ ] Name mangling / symbol visibility: exported/imported symbols, versioned symbols,
      inline/inlined-static duplication, ODR violations across shared objects.
- [ ] Exception/unwind semantics across boundaries; error codes vs exceptions vs panics;
      longjmp interacting with C++ destructors or Rust panics across FFI.
- [ ] Linkage: search path/rpath, conflicting library versions loaded, `LD_DEBUG`/
      `DYLD_PRINT_LIBRARIES`, symbol interposition, static vs dynamic linking.
- [ ] ABI stability: struct layout changes between library versions, enum width,
      vtable layout, ABI tags on inline namespaces.
- [ ] Signals/threads: signal handler async-safety, thread-local storage across modules,
      scheduler affinity/cgroup CPU limits affecting timing.

## Generated code and runtime

- [ ] Optimization level and flags match production; map/inspection of the exact build.
- [ ] Inlining, vectorization, bounds-check elimination, loop unrolling observed in
      disassembly/IR; expected optimization actually landed (and did not change semantics
      under UB).
- [ ] JIT/GC interaction: safepoints, deoptimization, GC pauses, finalizer/weak refs,
      JIT compilation vs interpreted frames in profiles.
- [ ] Kernel/runtime interface: syscall latency/errors, page faults, cgroup memory/CPU
      pressure, NUMA placement, iowait not conflated with CPU time.
- [ ] GPU: kernel occupancy/register limits, memory coalescing, host-device sync stalls,
      shader compilation timings separated from kernel execution.

## Experiment design

- [ ] One variable changed per experiment (flag, architecture, allocator, kernel option,
      input) with prediction stated before running.
- [ ] Cross-build comparison reproduces on a second run/machine; single-machine result
      labelled as such.
- [ ] Minimum reproduction built with identical flags remains failing.
- [ ] Measurements report exact toolchain/kernel/driver/hardware versions and whether
      symbolized. Anything past the evidence marked as hypothesis with next probe.
