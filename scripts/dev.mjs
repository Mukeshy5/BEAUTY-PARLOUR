import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const envFile = fileURLToPath(new URL('../backend/.env', import.meta.url))
if (existsSync(envFile)) process.loadEnvFile(envFile)

const apps = [
  spawn(process.execPath, ['--watch', 'backend/index.js'], { cwd: root, stdio: 'inherit' }),
  spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--bypass-lock'], {
    cwd: fileURLToPath(new URL('../frontend/', import.meta.url)),
    env: { ...process.env, BACKEND_PORT: process.env.PORT || '4000' },
    stdio: 'inherit',
  }),
]

function stop(code) {
  process.exitCode = code
  for (const app of apps) if (app.exitCode === null && app.signalCode === null) app.kill()
}

for (const app of apps) {
  app.once('error', (error) => { console.error(error.message); stop(1) })
  app.once('exit', (code) => { if (process.exitCode === undefined) stop(code ?? 1) })
}
process.once('SIGINT', () => stop(0))
process.once('SIGTERM', () => stop(0))
