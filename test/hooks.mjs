// Node resolve hook so the watch code (extensionless imports) runs under `node --test`.
// utils/constants.js comes from the scaffold PR; fall back to a fixture until it lands.
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const FIXTURE = new URL('./fixtures/constants.js', import.meta.url).href

export async function resolve(specifier, context, next) {
  if (specifier.startsWith('.') && !/\.[mc]?js$/.test(specifier)) {
    const url = new URL(specifier + '.js', context.parentURL)
    if (existsSync(fileURLToPath(url))) return { url: url.href, shortCircuit: true, format: 'module' }
    if (specifier.endsWith('/constants')) return { url: FIXTURE, shortCircuit: true, format: 'module' }
  }
  return next(specifier, context)
}

export async function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.js')) return next(url, { ...context, format: 'module' })
  return next(url, context)
}
