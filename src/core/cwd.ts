import path from 'node:path';
import process from 'node:process';

/**
 * Resolves paths relative to the current working directory
 * @param paths - Path segments to join with current working directory
 * @returns Absolute path resolved from current working directory
 * @example
 * ```ts
 * cwd(); // -> /Users/user/project
 * cwd('src', 'index.ts'); // -> /Users/user/project/src/index.ts
 * ```
 */
export function cwd(...paths: string[]): string {
  return path.resolve(process.cwd(), ...paths);
}
