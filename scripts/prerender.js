import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const rootDirectory = process.cwd()
const outputPath = path.join(rootDirectory, 'dist', 'index.html')
const rootPlaceholder = '<div id="root"></div>'
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(StrictMode, null, createElement(App)))
  const html = await readFile(outputPath, 'utf8')
  const placeholderCount = html.split(rootPlaceholder).length - 1

  if (placeholderCount !== 1) {
    throw new Error(`Se esperaba encontrar un único contenedor raíz en ${outputPath}.`)
  }

  await writeFile(
    outputPath,
    html.replace(rootPlaceholder, `<div id="root">${markup}</div>`),
    'utf8',
  )
} finally {
  await vite.close()
}
