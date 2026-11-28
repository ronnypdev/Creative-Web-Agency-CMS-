/// <reference types="vite/client" />

import { createFileRoute, Outlet } from '@tanstack/react-router'

import styles from './_frontend/styles.css?url'

export const Route = createFileRoute('/_frontend')({
  component: FrontendLayout,
  head: () => ({
    meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    links: [{ rel: 'stylesheet', href: styles }],
  }),
})

function FrontendLayout() {
  return (
    <div className="site">
      <Outlet />
    </div>
  )
}
