# CYBRA Self-Writing Runtime

A small Node.js ES-module project that generates simple agent modules into a dedicated output directory.

## Safety and file handling

- Generated names are validated as JavaScript identifiers.
- Generated files are written under `generated/` by default.
- Existing files are never overwritten.
- The runtime has explicit `start()` and `stop()` methods and can be imported without starting timers.

## Commands

```bash
npm ci
npm test
npm start
```

Generated files are local runtime output and are excluded from Git.
