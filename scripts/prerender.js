import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const rootDirectory = process.cwd()
const distributionDirectory = path.join(rootDirectory, 'dist')
const rootPlaceholder = '<div id="root"></div>'
const seoPlaceholder = /<!-- ROUTE_SEO_START -->[\s\S]*?<!-- ROUTE_SEO_END -->/
const vite = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const [{ default: App }, { routes }, { renderSeoHead }] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/routes.js'),
    vite.ssrLoadModule('/src/seo.js'),
  ])
  const templatePath = path.join(distributionDirectory, 'index.html')
  const template = await readFile(templatePath, 'utf8')

  if ((template.match(seoPlaceholder) ?? []).length !== 1) {
    throw new Error(`Se esperaba encontrar un único bloque SEO en ${templatePath}.`)
  }

  for (const route of routes) {
    const outputDirectory = path.join(
      distributionDirectory,
      ...route.path.split('/').filter(Boolean),
    )
    const outputPath = path.join(outputDirectory, 'index.html')
    const markup = renderToString(
      createElement(
        StrictMode,
        null,
        createElement(App, { pathname: route.path }),
      ),
    )
    const placeholderCount = template.split(rootPlaceholder).length - 1

    if (placeholderCount !== 1) {
      throw new Error(`Se esperaba encontrar un único contenedor raíz en ${templatePath}.`)
    }

    const html = template
      .replace(seoPlaceholder, renderSeoHead(route))
      .replace(rootPlaceholder, `<div id="root">${markup}</div>`)

    await mkdir(outputDirectory, { recursive: true })
    await writeFile(outputPath, html, 'utf8')
  }
} finally {
  await vite.close()
}
