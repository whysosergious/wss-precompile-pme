import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  esbuild: {
    // minify: true
  },
  build: {
    // cssCodeSplit: false,
    target: 'esnext',
    minify: false,
    rollupOptions: {
      output: {
        esModule: true,
        entryFileNames: `pme.mod.js`,
        chunkFileNames: `chunks/[name].pme.js`,
        assetFileNames: `asset/[name].pme.[ext]`,
        // manualChunks: () => 'everything.js' // Ensure all chunks are combined into a single file
      }
    },
    lib: {
      entry: resolve(__dirname, 'src/mod.mts'),
      name: 'pme',
      formats: ['es']
    }
  }
})

// vite.config.js
// import { defineConfig } from 'vite'
// import path from "path"

// export default defineConfig({
//   optimizeDeps: {
//     include: ['@codemirror/state', '@codemirror/view'],
//   },
//   resolve: {
//     alias: {
//       '@codemirror/state': path.resolve(
//         __dirname,
//         './node_modules/@codemirror/state/dist/index.cjs'
//       ),
//       '@codemirror/lang-yaml': path.resolve(
//         __dirname,
//       ),
//       '@codemirror/lang-json': path.resolve(
//         __dirname,
//         './node_modules/@codemirror/lang-json/dist/index.cjs'
//       )
//     }
//   },
// })