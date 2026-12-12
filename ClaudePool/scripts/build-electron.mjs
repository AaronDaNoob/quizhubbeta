import pkg from 'esbuild'
const { build } = pkg
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.join(__dirname, '..')
const outdir = path.join(projectRoot, 'dist-electron')

async function buildElectron() {
  await build({
    entryPoints: [path.join(projectRoot, 'electron/main.ts')],
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'cjs',
    outfile: path.join(outdir, 'main.cjs'),
    external: ['electron', 'ws', 'jsdom'],
    sourcemap: true,
    keepNames: false
  })

  await build({
    entryPoints: [path.join(projectRoot, 'electron/preload.ts')],
    bundle: true,
    platform: 'node',
    target: 'node20',
    format: 'cjs',
    outfile: path.join(outdir, 'preload.cjs'),
    external: ['electron'],
    sourcemap: true,
    keepNames: false
  })
}

buildElectron().catch(error => {
  console.error(error)
  process.exit(1)
})
