import { createFileRoute } from '@tanstack/react-router'
import { Nav, type NavProps } from './-header/Nav'

const navigation = {
  brand: 'StudioX',
  links: [
    { label: 'Work', url: '/work' },
    { label: 'Services', url: '/services' },
    { label: 'About', url: '/about' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact' },
  ],
  signUp: { label: 'Sign up', url: '/signup' },
} satisfies NavProps

export const Route = createFileRoute('/_frontend/')({
  component: HomePage,
  head: () => ({
    meta: [{ title: 'Payload TanStack Blank Template' }],
  }),
})

function HomePage() {
  return (
    <>
      <header className="container">
        <Nav {...navigation} />
      </header>
      <StarterContent />
    </>
  )
}

function StarterContent() {
  return (
    <div className="home container" data-test="payload-ui-barrel-sentinel">
      <main className="content">
        <picture>
          <source srcSet="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg" />
          <img
            alt="Payload Logo"
            height={65}
            src="https://raw.githubusercontent.com/payloadcms/payload/main/packages/ui/src/assets/payload-favicon.svg"
            width={65}
          />
        </picture>
        <h1>Welcome to your new project.</h1>
        <div className="links">
          <a className="button" href="/admin" rel="noopener noreferrer" target="_blank">
            Go to admin panel
          </a>
          <a
            className="button button-secondary"
            href="https://payloadcms.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            Documentation
          </a>
        </div>
      </main>
      <footer className="footer text-muted">
        <p>Update this page by editing</p>
        <code className="surface">src/app/_frontend/index.tsx</code>
      </footer>
    </div>
  )
}
