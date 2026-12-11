import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'electron-vite'

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        input: fileURLToPath(new URL('./electron/main/index.ts', import.meta.url))
      }
    }
  },
  preload: {
    build: {
      rollupOptions: {
        input: fileURLToPath(new URL('./electron/preload/index.ts', import.meta.url)),
        output: {
          format: 'cjs',
          entryFileNames: '[name].cjs'
        }
      }
    }
  },
  renderer: {
    root: '.',
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      host: '127.0.0.1'
    },
    plugins: [vue()],
    build: {
      rollupOptions: {
        input: fileURLToPath(new URL('./index.html', import.meta.url))
      }
    }
  }
})
