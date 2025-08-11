import { defineConfig } from 'vite'
import viteImagemin from 'vite-plugin-imagemin'
import path from 'path'
import {resolve} from 'path'
import handlebars from 'vite-plugin-handlebars'

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  plugins: [
    viteImagemin({
      webp: {
        quality: 75,
        lossless: false
      },
      
      svgo: {
        plugins: [
          {
            name: 'removeViewBox',
          },
          {
            name: 'removeEmptyAttrs',
            active: false,
          },
        ],
      },
    }),
    handlebars({
      partialDirectory: [
        resolve(__dirname, './src/partials/'),
      ],
    })
  ],
  build: {
    cssCodeSplit: true,
    outDir: '../dist',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
      },
    },
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
})
