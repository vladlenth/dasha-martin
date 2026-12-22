import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/entities/project/index.ts'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preload-cover',
      transformIndexHtml() {
        return [
          {
            tag: 'link',
            attrs: { rel: 'preload', as: 'image', href: projects[0].poster, fetchpriority: 'high' },
            injectTo: 'head',
          },
        ]
      },
    },
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
