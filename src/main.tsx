import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import { routes } from './routes.tsx'

const router = createBrowserRouter(routes)
const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Pages are pre-rendered at build time (scripts/prerender.mjs): hydrate that HTML instead of replacing it.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
