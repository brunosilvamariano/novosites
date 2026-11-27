import { readFile } from 'node:fs/promises'
import path from 'node:path'
/** Unknown URLs always return the Brazilian Portuguese error document. */
export async function GET() {
  const html = await readFile(path.join(process.cwd(), 'public/localized/pt/404.html'), 'utf8')
  return new Response(html, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })
}
