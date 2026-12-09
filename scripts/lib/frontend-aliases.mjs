import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const projectRoot = fileURLToPath(new URL('../../', import.meta.url))
const { compilerOptions } = JSON.parse(readFileSync(path.join(projectRoot, 'tsconfig.json'), 'utf8'))

export const frontendAliases = Object.fromEntries(
  Object.entries(compilerOptions.paths).map(([alias, targets]) => [
    alias.replace(/\/\*$/, ''),
    path.resolve(projectRoot, targets[0].replace(/\/\*$/, '')),
  ]),
)
