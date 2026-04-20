import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const stylesDir = path.resolve(__dirname, 'src/styles')
const toSassUrl = (filePath) => filePath.replace(/\\/g, '/')

const variablesScss = toSassUrl(path.join(stylesDir, 'variables.scss'))
const mixinsScss = toSassUrl(path.join(stylesDir, 'mixins.scss'))

/** Подставляется в начало каждого .scss (кроме variables и mixins), без ручного @use */
const globalScssPrepend = `@use "${variablesScss}" as *;\n@use "${mixinsScss}" as *;\n`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData(source, filePath) {
          const base = path.basename(filePath)
          if (base === 'variables.scss' || base === 'mixins.scss') return source
          return globalScssPrepend + source
        },
      },
    },
  },
})
