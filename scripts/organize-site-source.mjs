/** One-time naming pass: section ownership is visible in the directory tree. */
import fs from 'node:fs/promises'
const directory = 'src/site/'
const manifest = JSON.parse(await fs.readFile(directory+'manifest.json','utf8'))
const templates = await Promise.all(Object.entries(manifest.pages).map(async ([id,file]) => ({id,file,html:await fs.readFile(directory+file,'utf8')})))
const usages = new Map()
for (const page of templates) for (const token of page.html.matchAll(/\{\{section:([^}]+)\}\}/g)) {
  if (!usages.has(token[1])) usages.set(token[1],[])
  usages.get(token[1]).push(page.id)
}
const names = new Map()
for (const [file,pages] of usages) {
  const kind = file.split('/').at(-1).replace(/-[a-f0-9]{8}\.html$/,'')
  const folder = pages.length > 1 ? 'shared' : pages[0]
  let destination = `sections/${folder}/${kind}.html`
  if ([...names.values()].includes(destination)) destination = `sections/${folder}/${kind}-${pages[0]}.html`
  await fs.mkdir(directory+`sections/${folder}`,{recursive:true})
  await fs.copyFile(directory+file,directory+destination)
  names.set(file,destination)
}
for (const page of templates) {
  const html = page.html.replace(/\{\{section:([^}]+)\}\}/g,(_,file) => `{{section:${names.get(file)}}}`)
  await fs.writeFile(directory+page.file,html)
}
// Only remove flat generated migration sections, all under src/site/sections.
for (const entry of await fs.readdir(directory+'sections',{withFileTypes:true})) {
  if (entry.isFile() && /-[a-f0-9]{8}\.html$/.test(entry.name)) await fs.unlink(directory+'sections/'+entry.name)
}
console.log(`Organized ${names.size} sections by shared or page ownership.`)
