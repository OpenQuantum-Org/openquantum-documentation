import { type CSSProperties, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Menu, Search, X } from 'lucide-react'
import ReactMarkdown, { type Components } from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import rehypeRaw from 'rehype-raw'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import 'katex/dist/katex.min.css'
import {
  defaultDocPage,
  docsNav,
  getPageByRoute,
  normalizeSegments,
  orderedDocPages,
  type DocNavNode,
  type DocPage,
} from './docsData'
import {
  BeamWalkingExplorer,
  DbrModeExplorer,
  DopplerCoolingExplorer,
  ErrorSignalExplorer,
  MotCaptureExplorer,
  PidServoSimulator,
  PolarityMatchExplorer,
  RadiationPressureExplorer,
  SaturatedAbsorptionExplorer,
  SaturationCalculator,
  SidebandLockExplorer,
  TimeOfFlightExplorer,
  VacuumPressureExplorer,
  Rb85LevelTree,
} from './InteractivePlots'
import { DocsFigure } from './StaticFigures'
import './docs.css'

const docsBasePath = () => ''
const publishedDocRoutes = new Set(orderedDocPages.map((page) => page.route))

const cleanRoute = (route: string) => route.replace(/^\/+|\/+$/g, '')

const routeFromLocation = () => {
  const basePath = docsBasePath()
  let pathname = decodeURIComponent(window.location.pathname)

  if (basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))) {
    pathname = pathname.slice(basePath.length)
  }

  return cleanRoute(pathname)
}

const docsHref = (route = '', hash = '') => {
  const basePath = docsBasePath()
  const clean = cleanRoute(route)
  const path = basePath ? (clean ? `${basePath}/${clean}` : basePath) : clean ? `/${clean}` : '/'

  return `${path}${hash}`
}

const currentDirectory = (path: string) => path.split('/').slice(0, -1).join('/')

const encodePath = (path: string) => path.split('/').map(encodeURIComponent).join('/')

const isExternalHref = (href: string) => /^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith('//')

const stripInlineMarkdown = (value: string) =>
  value
    .replace(/<[^>]+>/g, '')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/[`*_~$]/g, '')
    .trim()

const slugify = (value: string) =>
  stripInlineMarkdown(value)
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

const extractHeadings = (content: string) => {
  const seen = new Map<string, number>()
  const headings: Array<{ id: string; level: number; title: string }> = []

  for (const line of content.split('\n')) {
    const match = line.match(/^(#{1,3})\s+(.+)$/)

    if (!match) {
      continue
    }

    const level = match[1].length
    const title = stripInlineMarkdown(match[2])
    const baseSlug = slugify(title) || 'section'
    const count = seen.get(baseSlug) ?? 0
    seen.set(baseSlug, count + 1)
    const id = count === 0 ? baseSlug : `${baseSlug}-${count}`

    if (level > 1) {
      headings.push({ id, level, title })
    }
  }

  return headings
}

const resolveDocRoute = (href: string, page: DocPage) => {
  if (isExternalHref(href)) {
    return undefined
  }

  const [rawPath, rawHash = ''] = href.split('#')
  const hash = rawHash ? `#${rawHash}` : ''

  if (!rawPath) {
    return { hash, route: page.route }
  }

  const joinedPath = rawPath.startsWith('/')
    ? rawPath.replace(/^\/+/, '')
    : normalizeSegments(`${currentDirectory(page.path)}/${rawPath}`)
  const normalizedPath = normalizeSegments(joinedPath)
  const directRoute = normalizedPath.replace(/\.md$/, '').replace(/\/README$/, '')
  const pageRoute = directRoute === 'README' ? '' : directRoute

  return publishedDocRoutes.has(pageRoute) ? { hash, route: pageRoute } : undefined
}

const resolveImageSrc = (src: string | undefined, page: DocPage) => {
  if (!src || isExternalHref(src) || src.startsWith('data:') || src.startsWith('/')) {
    return src
  }

  const [rawPath, suffix = ''] = src.split(/([?#].*)/)
  const normalized = normalizeSegments(`${currentDirectory(page.path)}/${rawPath}`)

  return `/docs-assets/${encodePath(normalized)}${suffix}`
}

function SidebarNode({
  currentRoute,
  depth = 0,
  node,
  onNavigate,
}: {
  currentRoute: string
  depth?: number
  node: DocNavNode
  onNavigate: (route: string) => void
}) {
  if (node.section) {
    return (
      <div className="docs-nav-section">
        <p>{node.title}</p>
        <div className="docs-nav-section-items">
          {node.children.map((child) => (
            <SidebarNode
              currentRoute={currentRoute}
              depth={0}
              key={child.id}
              node={child}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    )
  }

  const isActive = node.route === currentRoute

  return (
    <>
      <a
        className={`docs-nav-link ${isActive ? 'is-active' : ''}`}
        href={docsHref(node.route)}
        onClick={(event) => {
          event.preventDefault()
          onNavigate(node.route ?? '')
        }}
        style={{ '--depth': depth } as CSSProperties}
      >
        {node.title}
      </a>
      {node.children.map((child) => (
        <SidebarNode
          currentRoute={currentRoute}
          depth={depth + 1}
          key={child.id}
          node={child}
          onNavigate={onNavigate}
        />
      ))}
    </>
  )
}

export default function DocsApp() {
  const [currentRoute, setCurrentRoute] = useState(() => routeFromLocation())
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const currentPage = getPageByRoute(currentRoute) ?? defaultDocPage

  const searchResults = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase()

    if (trimmedQuery.length < 2) {
      return []
    }

    return orderedDocPages
      .filter((page) => {
        const haystack = `${page.title} ${page.excerpt} ${page.content}`.toLowerCase()
        return haystack.includes(trimmedQuery)
      })
      .slice(0, 8)
  }, [query])

  const pageIndex = currentPage
    ? orderedDocPages.findIndex((page) => page.route === currentPage.route)
    : -1
  const previousPage = pageIndex > 0 ? orderedDocPages[pageIndex - 1] : undefined
  const nextPage =
    pageIndex >= 0 && pageIndex < orderedDocPages.length - 1
      ? orderedDocPages[pageIndex + 1]
      : undefined
  const headings = currentPage ? extractHeadings(currentPage.content) : []

  const navigateTo = (route: string, hash = '') => {
    const clean = cleanRoute(route)
    window.history.pushState(null, '', docsHref(clean, hash))
    setCurrentRoute(clean)
    setMenuOpen(false)
    setQuery('')

    window.setTimeout(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
        return
      }

      window.scrollTo({ top: 0 })
    }, 0)
  }

  useEffect(() => {
    const onPopState = () => setCurrentRoute(routeFromLocation())

    window.addEventListener('popstate', onPopState)

    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (currentPage) {
      document.title = `${currentPage.title} | OpenQuantum Docs`
    }
  }, [currentPage])

  if (!currentPage) {
    return null
  }

  const markdownComponents: Components = {
    a({ children, href = '', ...props }) {
      const resolved = resolveDocRoute(href, currentPage)

      if (resolved) {
        return (
          <a
            {...props}
            href={docsHref(resolved.route, resolved.hash)}
            onClick={(event) => {
              event.preventDefault()
              navigateTo(resolved.route, resolved.hash)
            }}
          >
            {children}
          </a>
        )
      }

      return (
        <a {...props} href={href} rel="noreferrer" target={isExternalHref(href) ? '_blank' : undefined}>
          {children}
        </a>
      )
    },
    img({ alt = '', src, ...props }) {
      return <img {...props} alt={alt} loading="lazy" src={resolveImageSrc(src, currentPage)} />
    },
    // Interactive figures. Used from markdown as custom elements, e.g.
    // <error-signal-explorer></error-signal-explorer>
    'error-signal-explorer': () => <ErrorSignalExplorer />,
    'pid-servo-simulator': () => <PidServoSimulator />,
    'radiation-pressure-explorer': () => <RadiationPressureExplorer />,
    'doppler-cooling-explorer': () => <DopplerCoolingExplorer />,
    'rb85-level-tree': () => <Rb85LevelTree />,
    'mot-capture-explorer': () => <MotCaptureExplorer />,
    'saturated-absorption-explorer': () => <SaturatedAbsorptionExplorer />,
    'beam-walking-explorer': () => <BeamWalkingExplorer />,
    'time-of-flight-explorer': () => <TimeOfFlightExplorer />,
    'saturation-calculator': () => <SaturationCalculator />,
    'polarity-match-explorer': () => <PolarityMatchExplorer />,
    'dbr-mode-explorer': () => <DbrModeExplorer />,
    'vacuum-pressure-explorer': () => <VacuumPressureExplorer />,
    'sideband-lock-explorer': () => <SidebandLockExplorer />,
    // Static figures: <docs-figure name="..." caption="..."></docs-figure>
    'docs-figure': ({ name, caption }: { name?: string; caption?: string }) => <DocsFigure name={name} caption={caption} />,
  } as Components

  return (
    <div className="docs-shell">
      <header className="docs-topbar">
        <button
          className="docs-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close documentation menu' : 'Open documentation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a className="docs-brand" href="https://open-quantum.org/">
          <img src="/assets/images/openquantum-full-stacked.svg" alt="OpenQuantum" />
          <span>Docs</span>
        </a>
        <a className="docs-site-link" href={docsHref()}>
          Documentation
        </a>
      </header>

      <button
        className={`docs-scrim ${menuOpen ? 'is-open' : ''}`}
        type="button"
        aria-label="Close documentation menu"
        onClick={() => setMenuOpen(false)}
      />

      <aside className={`docs-sidebar ${menuOpen ? 'is-open' : ''}`}>
        <div className="docs-search">
          <Search size={16} aria-hidden="true" />
          <input
            aria-label="Search documentation"
            placeholder="Search docs"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
        </div>

        {searchResults.length > 0 ? (
          <div className="docs-search-results">
            {searchResults.map((page) => (
              <a
                href={docsHref(page.route)}
                key={page.path}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(page.route)
                }}
              >
                <span>{page.title}</span>
                <small>{page.excerpt}</small>
              </a>
            ))}
          </div>
        ) : null}

        <nav className="docs-nav" aria-label="Documentation navigation">
          {docsNav.map((node) => (
            <SidebarNode
              currentRoute={currentPage.route}
              key={node.id}
              node={node}
              onNavigate={navigateTo}
            />
          ))}
        </nav>
      </aside>

      <main className="docs-main">
        <article className="docs-article">
          <ReactMarkdown
            components={markdownComponents}
            rehypePlugins={[rehypeRaw, rehypeSlug, rehypeKatex]}
            remarkPlugins={[remarkGfm, remarkMath]}
          >
            {currentPage.content}
          </ReactMarkdown>

          <nav className="docs-pagination" aria-label="Documentation pagination">
            {previousPage ? (
              <a
                className="docs-page-step"
                href={docsHref(previousPage.route)}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(previousPage.route)
                }}
              >
                <ArrowLeft size={16} />
                <span>
                  <small>Previous</small>
                  {previousPage.title}
                </span>
              </a>
            ) : (
              <span />
            )}

            {nextPage ? (
              <a
                className="docs-page-step is-next"
                href={docsHref(nextPage.route)}
                onClick={(event) => {
                  event.preventDefault()
                  navigateTo(nextPage.route)
                }}
              >
                <span>
                  <small>Next</small>
                  {nextPage.title}
                </span>
                <ArrowRight size={16} />
              </a>
            ) : null}
          </nav>
        </article>

        <aside className="docs-toc" aria-label="On this page">
          <p>On this page</p>
          {headings.length > 0 ? (
            <div>
              {headings.map((heading) => (
                <a
                  className={`level-${heading.level}`}
                  href={`#${heading.id}`}
                  key={heading.id}
                >
                  {heading.title}
                </a>
              ))}
            </div>
          ) : (
            <span>No sections yet.</span>
          )}
        </aside>
      </main>
    </div>
  )
}
