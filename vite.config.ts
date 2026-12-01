import { glob } from '@dephub/fs-kit';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

import { cwd } from './src/core/cwd.ts';

const entry = await glob(['src/**/*.ts', '!src/**/*.test.ts']);

const dtsPlugin = dts({
  entryRoot: 'src',
  exclude: ['vite.config.ts', 'src/cli.ts', 'src/**/*.test.ts'],
  outDirs: 'dist',
  tsconfigPath: './tsconfig.json',
});

export default defineConfig({
  build: {
    emptyOutDir: true,
    lib: {
      entry,
    },

    reportCompressedSize: true,
    rollupOptions: {
      external: ['*'],
      output: [
        {
          dir: 'dist',
          entryFileNames: '[name].js',
          format: 'esm',
          preserveModules: true,
          preserveModulesRoot: 'src',
        },
      ],
    },
    ssr: true,

    target: 'esnext',
  },
  plugins: [dtsPlugin],
  resolve: {
    alias: {
      '#': cwd('src'),
    },
  },
});
