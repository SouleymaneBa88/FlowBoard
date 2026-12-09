import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { BoardPage } from '@/pages/BoardPage'
import { BoardsPage } from '@/pages/BoardsPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Routes de l'application (détail dans docs/routes.md).
 * Créé une seule fois, en dehors de l'arbre React.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: 'boards', Component: BoardsPage },
      { path: 'boards/:boardId', Component: BoardPage },
    ],
  },
  { path: '/login', Component: LoginPage },
  { path: '*', Component: NotFoundPage },
])
