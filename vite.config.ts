import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { wedding } from './src/data/wedding.ts'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const imagesDir = resolve(import.meta.dirname, 'public/images')

/** Files actually present in /public/images, so missing art never triggers a 404 */
function listImages(): string[] {
  try {
    return readdirSync(imagesDir)
      .filter((f) => /\.(webp|jpe?g|png|avif|svg)$/i.test(f))
      .map((f) => 'images/' + f)
  } catch {
    return []
  }
}

/** Fills the Open Graph / meta placeholders in index.html from wedding.ts */
function weddingMeta(): Plugin {
  const site = wedding.siteUrl.replace(/\/$/, '')
  const tokens: Record<string, string> = {
    __TITLE__: esc(wedding.meta.title),
    __DESCRIPTION__: esc(wedding.meta.description),
    __OG_IMAGE__: esc(site + '/' + wedding.meta.ogImage.replace(/^\//, '')),
    __SITE_URL__: esc(site + '/'),
  }
  return {
    name: 'wedding-meta',
    transformIndexHtml: (html) => html.replace(/__[A-Z_]+__/g, (t) => tokens[t] ?? t),
  }
}

/** Restart the dev server when artwork is added/removed so it shows up immediately */
function watchImages(): Plugin {
  return {
    name: 'watch-images',
    configureServer(server) {
      const onChange = (file: string) => {
        if (resolve(file).startsWith(imagesDir)) server.restart()
      }
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
    },
  }
}

export default defineConfig({
  // Relative asset URLs: works at a domain root (Vercel/Netlify) and in a sub-folder (GitHub Pages)
  base: './',
  plugins: [react(), weddingMeta(), watchImages()],
  define: {
    __AVAILABLE_IMAGES__: JSON.stringify(listImages()),
  },
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
})
