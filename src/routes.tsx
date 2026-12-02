import type { RouteObject } from 'react-router'
import RootLayout from './layouts/RootLayout.tsx'
import Home from './pages/Home.tsx'
import About from './pages/About.tsx'
import Contact from './pages/Contact.tsx'
import Feedback from './pages/Feedback.tsx'
import NotFound from './pages/NotFound.tsx'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'feedback', Component: Feedback },
      { path: '*', Component: NotFound },
    ],
  },
]
