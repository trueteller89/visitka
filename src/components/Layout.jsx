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
    <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-ink text-[13px] font-bold text-cream transition-transform group-hover:-rotate-6 sm:size-10 sm:rounded-2xl sm:text-sm">
        {group.shortName.split('-')[0]}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-sm font-semibold sm:text-base">
          {group.shortName}
        </span>
        <span className="block truncate text-[10px] font-medium tracking-wide text-muted uppercase sm:text-[11px]">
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
        <div className="mx-auto w-full max-w-6xl px-4 py-2.5 sm:px-8 sm:py-3">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            <Logo />
            <div className="flex items-center gap-2 sm:gap-7">
              <nav className="hidden items-center gap-7 text-[13px] font-semibold text-muted md:flex">
                {links}
              </nav>
              <a
                href={group.contacts[0].href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap text-cream transition-colors hover:bg-accent sm:px-4 sm:py-2 sm:text-[13px]"
              >
                Чат групи
              </a>
            </div>
          </div>

          <nav className="no-scrollbar -mx-4 mt-2 flex items-center gap-5 overflow-x-auto px-4 pb-0.5 text-[13px] font-semibold text-muted sm:-mx-8 sm:px-8 md:hidden">
            {links}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line/70 bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-2 px-5 py-7 text-center text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-8 sm:text-left">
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