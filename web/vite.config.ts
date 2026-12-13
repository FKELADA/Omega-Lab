import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'

// Single version source: package.json (shown in the home page footer).
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string }

// https://vite.dev/config/
export default defineConfig({
  // Served from a sub-path on GitHub Pages (/Omega-Lab/): set BASE at build time. Routes use the hash.
  base: process.env.BASE ?? '/',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [svelte()],
  server: {
    // documentation.md lives at the repository root, one level above the app.
    fs: { allow: ['..'] },
  },
})
