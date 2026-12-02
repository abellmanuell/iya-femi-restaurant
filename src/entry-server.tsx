// Server entry used only at build time to pre-render each page to static HTML (see scripts/prerender.mjs).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { routes } from './routes.tsx'
import { pageSeo, siteUrl } from './config/seo.ts'

export { pageSeo, siteUrl }

export async function render(path: string) {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`${siteUrl}${path}`))
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${path}`)
  const router = createStaticRouter(handler.dataRoutes, context)
  return renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
}
