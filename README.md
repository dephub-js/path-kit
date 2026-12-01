# @dephub/path-kit 📁

> Tiny, ESM-only path utilities for Node.js.

[![NPM version](https://img.shields.io/npm/v/@dephub/path-kit.svg?style=flat)](https://npmjs.org/package/@dephub/path-kit)
[![ESM-only](https://img.shields.io/badge/ESM-only-brightgreen?style=flat)](https://nodejs.org/)

## Features ✨

- 🧭 **`cwd`** — Resolve paths relative to the current working directory.
- 📦 **`dirname`** — ESM-friendly `__dirname` replacement using `import.meta`.
- 🪶 **Zero dependencies** — Built entirely on `node:path` and `node:url`.

---

## Installation 📦

- npm: `npm install @dephub/path-kit`
- pnpm: `pnpm add @dephub/path-kit`
- yarn: `yarn add @dephub/path-kit`
- bun: `bun add @dephub/path-kit`

---

## Usage 🎯

### API 🧩

```ts
import { cwd, dirname } from '@dephub/path-kit';

// Resolve from the current working directory
cwd('src', 'index.ts'); // -> /Users/user/project/src/index.ts

// Resolve from the current module directory (ESM-safe __dirname)
dirname(import.meta, 'data.json'); // -> /project/src/utils/data.json
```

### Available exports

| Category  | Functions        |
| --------- | ---------------- |
| **Paths** | `cwd`, `dirname` |

---

## License 📄

MIT License – see [LICENSE](LICENSE) for details.

**Author:** Estarlin R ([estarlincito.com](https://estarlincito.com))
