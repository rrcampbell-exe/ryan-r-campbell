import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import advanceReaders from './api/advance-readers.js'
import latestPosts from './api/latest-posts.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'local-api',
      configureServer(server) {
        server.middlewares.use('/api/latest-posts', latestPosts)
        server.middlewares.use('/api/advance-readers', advanceReaders)
      },
    },
  ],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@components': resolve(import.meta.dirname, 'src/components'),
      '@constants': resolve(import.meta.dirname, 'src/constants'),
      '@assets': resolve(import.meta.dirname, 'src/assets'),
      '@pages': resolve(import.meta.dirname, 'src/pages'),
      '@utils': resolve(import.meta.dirname, 'src/utils'),
      '@hooks': resolve(import.meta.dirname, 'src/hooks'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.js'],
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  },
  build: {
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router': ['react-router-dom'],
          'vis': ['@visx/wordcloud', '@visx/text', '@visx/scale'],
        }
      }
    }
  }
})
