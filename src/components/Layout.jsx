import { useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { group } from '../data/events'

const navItems = [
  { id: 'next', label: 'Наступна зустріч' },
  { id: 'memories', label: 'Спогади' },
  { id: 'contacts', label: 'Контакти' },
]

function Logo() {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-3">
      <span className="flex size-10 items-center justify-center rounded-2xl bg-ink text-sm font-bold text-cream transition-transform group-hover:-rotate-6">
        {group.shortName.split('-')[0]}
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base font-semibold">
          {group.shortName}
        </span>
        <span className="block text-[11px] font-medium tracking-wide text-muted uppercase">
          {group.program}
        </span>
      </span>
    </Link>
  )
}

function Layout() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!location.state?.scrollTo) return
    const timer = setTimeout(() => {
      document
        .getElementById(location.state.scrollTo)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => clearTimeout(timer)
  }, [location])

  const goToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const links = navItems.map((item) => (
    <button
      key={item.id}
      type="button"
      onClick={() => goToSection(item.id)}
      className="shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-ink"
    >
      {item.label}
    </button>
  ))

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto w-full max-w-6xl px-5 py-3 sm:px-8">
          <div className="flex items-center justify-between gap-6">
            <Logo />
            <div className="flex items-center gap-7">
              <nav className="hidden items-center gap-7 text-[13px] font-semibold text-muted md:flex">
                {links}
              </nav>
              <a
                href={group.contacts[0].href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-cream transition-colors hover:bg-accent"
              >
                Чат групи
              </a>
            </div>
          </div>

          <nav className="mt-2 flex items-center gap-5 overflow-x-auto pb-1 text-[13px] font-semibold text-muted md:hidden">
            {links}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line/70 bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {group.name} · {group.university}
          </p>
          <p className="flex items-center gap-1.5">
            Зроблено з
            <span aria-hidden="true">
              &#127866;
            </span>
            в РТ61
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Layout