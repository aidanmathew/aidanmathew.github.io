// Runs after `npm run build` (see "predeploy" in package.json).
//
// GitHub Pages only knows about files. Without this script, /projects and the
// other routes exist only inside the React app, so Pages answers them with
// 404.html and a "404 Not Found" status: visitors see the page, but search
// engines skip it and link previews can fail. This writes a real
// <route>/index.html for every page, each with its own title and description,
// and keeps 404.html as the fallback for any other address.

const fs = require('fs')
const path = require('path')
const vm = require('vm')

const root = path.join(__dirname, '..')
const buildDirectory = path.join(root, 'build')

// The data files are ES modules written for the app. Evaluate them here as
// plain data so this script runs on any Node version.
function loadDataModule(relativePath) {
  const source = fs
    .readFileSync(path.join(root, relativePath), 'utf8')
    .replace(/^export (const|function) (\w+)/gm, 'exports.$2 = $1 $2')
    .replace(/^exports\.(\w+) = const \w+ =/gm, 'exports.$1 =')
  const sandbox = { exports: {} }
  vm.runInNewContext(source, sandbox, { filename: relativePath })
  return sandbox.exports
}

const { ProjectList } = loadDataModule('src/dataHelpers/ProjectList.js')
const { SITE_URL, PAGES, projectMeta } = loadDataModule(
  'src/dataHelpers/PageMeta.js'
)

const template = fs.readFileSync(
  path.join(buildDirectory, 'index.html'),
  'utf8'
)

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function setMeta(html, attribute, name, value) {
  const pattern = new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`)
  if (!pattern.test(html)) {
    throw new Error(`build/index.html has no <meta ${attribute}="${name}">`)
  }
  return html.replace(pattern, `$1${escapeHtml(value)}$2`)
}

function renderPage(route, { title, description }) {
  let html = template.replace(
    /<title>[^<]*<\/title>/,
    `<title>${escapeHtml(title)}</title>`
  )
  html = setMeta(html, 'name', 'description', description)
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', description)
  html = setMeta(html, 'property', 'og:url', `${SITE_URL}${route}/`)
  return html
}

const routes = { ...PAGES }
for (const project of ProjectList) {
  routes[`/projects/${project.slug}`] = projectMeta(project)
}

for (const [route, meta] of Object.entries(routes)) {
  const directory = path.join(buildDirectory, route)
  fs.mkdirSync(directory, { recursive: true })
  fs.writeFileSync(path.join(directory, 'index.html'), renderPage(route, meta))
}

fs.copyFileSync(
  path.join(buildDirectory, 'index.html'),
  path.join(buildDirectory, '404.html')
)

console.log(`Wrote index.html for ${Object.keys(routes).length} routes.`)
