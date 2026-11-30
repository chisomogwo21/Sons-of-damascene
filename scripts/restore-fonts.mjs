#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const FONTS_DIR = path.resolve(process.cwd(), 'public', 'fonts')

const FONT_ENV_MAP = [
  { file: 'BespokeStencil-Bold.woff2', env: 'FONT_BESPOKE_STENCIL_BOLD' },
  { file: 'Supreme-Regular.woff2', env: 'FONT_SUPREME_REGULAR' },
]

for (const { file, env } of FONT_ENV_MAP) {
  const target = path.join(FONTS_DIR, file)
  if (fs.existsSync(target) && fs.statSync(target).size > 5 * 1024) {
    continue
  }
  const b64 = process.env[env]
  if (b64 && b64.trim()) {
    fs.mkdirSync(FONTS_DIR, { recursive: true })
    fs.writeFileSync(target, Buffer.from(b64.trim(), 'base64'))
    console.log(`[restore-fonts] Restored ${file} from ${env}`)
  }
}

