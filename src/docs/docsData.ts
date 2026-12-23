export type DocPage = {
  content: string
  excerpt: string
  path: string
  route: string
  title: string
}

export type DocNavNode = {
  children: DocNavNode[]
  id: string
  path?: string
  route?: string
  section?: boolean
  title: string
}

const rawDocs = import.meta.glob<string>('./content/**', {
  eager: true,
  import: 'default',
  query: '?raw',
})

const contentPrefix = './content/'

const decodeSummaryTitle = (value: string) =>
  value
    .replace(/\\\[/g, '[')
    .replace(/\\\]/g, ']')
    .replace(/&amp;/g, '&')
    .replace(/&#x20;/g, ' ')
    .trim()

const normalizeDocPath = (path: string) =>
  path
    .replace(contentPrefix, '')
    .replace(/^\.?\//, '')
    .replace(/\\/g, '/')
    .replace(/\/+/g, '/')

// \r?\n: git's autocrlf checks out CRLF on Windows, which must not leak the YAML onto the page.
const stripFrontmatter = (content: string) => content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')

export const normalizeSegments = (path: string) => {
  const output: string[] = []

  for (const segment of path.split('/')) {
    if (!segment || segment === '.') {
      continue
    }

    if (segment === '..') {
      output.pop()
      continue
    }

    output.push(segment)
  }

  return output.join('/')
}

export const docPathToRoute = (path: string) => {
  const clean = normalizeSegments(normalizeDocPath(path)).replace(/\.md$/, '')

  if (clean === 'README') {
    return ''
  }

  return clean.replace(/\/README$/, '')
}

const routeToComparablePath = (route: string) => {
  if (!route) {
    return 'README.md'
  }

  return route.endsWith('.md') ? route : `${route}.md`
}

const stripMarkdown = (content: string) =>
  content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/[#>*_`$~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const extractTitle = (content: string, path: string) => {
  const heading = content.match(/^#\s+(.+)$/m)?.[1]

  if (heading) {
    return decodeSummaryTitle(heading.replace(/`/g, ''))
  }

  const fallback = path
    .replace(/\.md$/, '')
    .split('/')
    .filter(Boolean)
    .pop()

  return decodeSummaryTitle((fallback ?? 'Documentation').replace(/[-_]/g, ' '))
}

const pageModules = Object.entries(rawDocs)
  .map(([modulePath, content]) => [normalizeDocPath(modulePath), stripFrontmatter(content)] as const)
  .filter(([path]) => path !== 'SUMMARY.md')

export const docPages: DocPage[] = pageModules
  .map(([path, content]) => ({
    content,
    excerpt: stripMarkdown(content).slice(0, 190),
    path,
    route: docPathToRoute(path),
    title: extractTitle(content, path),
  }))
  .sort((a, b) => a.path.localeCompare(b.path))

export const docPagesByRoute = new Map(docPages.map((page) => [page.route, page]))
export const docPagesByPath = new Map(docPages.map((page) => [page.path, page]))

const summary = rawDocs['./content/SUMMARY.md'] ?? ''

const linkedSummaryPaths = new Set<string>()

const makeId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const parseSummary = (content: string) => {
  const nodes: DocNavNode[] = []
  let stack: Array<{ children: DocNavNode[]; depth: number }> = [{ children: nodes, depth: -1 }]

  for (const line of content.split('\n')) {
    const sectionMatch = line.match(/^##\s+(.+)$/)

    if (sectionMatch) {
      const title = decodeSummaryTitle(sectionMatch[1])
      const sectionNode: DocNavNode = {
        children: [],
        id: makeId(title),
        section: true,
        title,
      }

      nodes.push(sectionNode)
      stack = [{ children: sectionNode.children, depth: -1 }]
      continue
    }

    const itemMatch = line.match(/^(\s*)\*\s+\[((?:\\.|[^\]])+)]\(([^)]+)\)/)

    if (!itemMatch) {
      continue
    }

    const [, indent, rawTitle, rawHref] = itemMatch
    const depth = Math.floor(indent.length / 2)
    const path = normalizeSegments(rawHref.trim())
    const route = docPathToRoute(path)
    const node: DocNavNode = {
      children: [],
      id: `${route || 'home'}-${depth}`,
      path,
      route,
      title: decodeSummaryTitle(rawTitle),
    }

    linkedSummaryPaths.add(path)

    while (stack.length > 1 && stack[stack.length - 1].depth >= depth) {
      stack.pop()
    }

    stack[stack.length - 1].children.push(node)
    stack.push({ children: node.children, depth })
  }

  return nodes
}

const summaryNav = parseSummary(summary)

export const docsNav: DocNavNode[] = summaryNav

const flattenNav = (nodes: DocNavNode[]): DocNavNode[] =>
  nodes.flatMap((node) => [
    ...(node.route !== undefined ? [node] : []),
    ...flattenNav(node.children),
  ])

export const orderedDocPages = flattenNav(docsNav)
  .map((node) => (node.route === undefined ? undefined : docPagesByRoute.get(node.route)))
  .filter((page): page is DocPage => Boolean(page))

const orderedDocPagesByRoute = new Map(orderedDocPages.map((page) => [page.route, page]))

export const defaultDocPage = docPagesByRoute.get('') ?? docPages[0]

export const getPageByRoute = (route: string) => {
  const cleanRoute = route.replace(/^\/+|\/+$/g, '')

  return (
    orderedDocPagesByRoute.get(cleanRoute) ??
    orderedDocPagesByRoute.get(docPathToRoute(routeToComparablePath(cleanRoute)))
  )
}
