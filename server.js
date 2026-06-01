import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 3851)
const dist = path.join(__dirname, 'dist')

app.disable('x-powered-by')
app.use(express.static(dist, {
  etag: true,
  maxAge: '1h',
  setHeaders(res, filePath) {
    if (filePath.endsWith('index.html')) res.setHeader('Cache-Control', 'no-cache')
  },
}))

app.get('/health', (_req, res) => {
  res.json({ ok: true, app: 'simplifiedcrew', version: '1.0.0' })
})

app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(dist, 'index.html'))
})

app.listen(port, host, () => {
  console.log(`simplifiedcrew listening on http://${host}:${port}`)
})
