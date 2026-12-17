import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Countdown from './Countdown'
import { formatDate, formatTime, getUpcoming, group } from '../data/events'

function CalendarBadge({ date }) {
  const d = new Date(date)
  const month = new Intl.DateTimeFormat('uk-UA', { month: 'short' }).format(d)
  return (
    <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-accent-soft text-accent sm:size-16">
      <span className="font-display text-xl leading-none font-semibold sm:text-2xl">
        {d.getDate()}
      </span>
      <span className="mt-1 text-[10px] font-semibold tracking-wide uppercase sm:text-[11px]">
        {month}
      </span>
    </div>
  )
}

const detailRows = (event) =>
  (event.details ?? [])
    .map((detail) => {
      const [label, ...value] = detail.split(':')
      return { label: label.trim(), value: value.join(':').trim() }
    })
    .filter((row) => row.label !== 'Місце')

function NextEvent() {
  const [next, ...rest] = getUpcoming()

  if (!next) {
    return (
      <section id="next" className="scroll-mt-28 px-4 py-14 sm:scroll-mt-24 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl rounded-3xl border border-line bg-paper p-8 text-center sm:p-10">
          <h2 className="font-display text-xl font-semibold text-balance sm:text-2xl">
            Наступна зустріч скоро з’явиться
          </h2>
          <p className="mt-3 text-muted">
            Стежте за чатом групи — анонс буде тут, щойно ми визначимось із датою.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="next" className="scroll-mt-28 px-4 py-14 sm:scroll-mt-24 sm:px-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-line bg-paper shadow-sm sm:rounded-[2rem]"
        >
          <div className="grid gap-8 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white uppercase sm:px-3.5 sm:text-xs">
                <span className="size-1.5 animate-pulse rounded-full bg-white" />
                наступна зустріч
              </span>

              <div className="mt-5 flex items-start gap-3 sm:mt-6 sm:gap-4">
                <CalendarBadge date={next.date} />
                <div className="min-w-0">
                  <h2 className="font-display text-2xl leading-tight font-semibold text-balance sm:text-4xl">
                    {next.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-muted sm:mt-1">
                    {formatDate(next.date, { weekday: 'long' })} · {formatTime(next.date)}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
                {next.summary}
              </p>

              <dl className="mt-6 space-y-3 text-sm sm:mt-7">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                  <dt className="w-28 shrink-0 font-semibold text-ink">Місце</dt>
                  <dd className="text-muted">{next.place}</dd>
                </div>
                {detailRows(next).slice(0, 3).map((row) => (
                  <div key={row.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                    <dt className="w-28 shrink-0 font-semibold text-ink">{row.label}</dt>
                    <dd className="text-muted">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={group.contacts[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-6 py-3 text-center text-sm font-semibold text-cream transition-colors hover:bg-accent sm:w-auto"
                >
                  Я прийду — записатись
                </a>
                <Link
                  to={`/event/${next.id}`}
                  className="rounded-full border border-ink/15 px-6 py-3 text-center text-sm font-semibold transition-colors hover:border-ink/40 sm:w-auto"
                >
                  Деталі події
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-ink p-5 text-cream sm:gap-8 sm:rounded-3xl sm:p-8">
              <div>
                <p className="text-[11px] font-semibold tracking-widest text-cream/50 uppercase sm:text-xs">
                  До зустрічі залишилось
                </p>
                <div className="mt-4 sm:mt-5">
                  <Countdown date={next.date} size="lg" />
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 p-3.5 sm:p-4">
                <p className="text-[11px] font-semibold tracking-wide text-cream/50 uppercase sm:text-xs">
                  Далі в афіші
                </p>
                {rest.length > 0 ? (
                  <div className="mt-3 space-y-1">
                    {rest.map((event) => (
                      <Link
                        key={event.id}
                        to={`/event/${event.id}`}
                        className="block rounded-xl px-2 py-2 transition-colors hover:bg-white/10"
                      >
                        <span className="block text-sm font-semibold">{event.title}</span>
                        <span className="text-xs text-cream/60">{formatDate(event.date)}</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-cream/60">
                    Більше анонсів поки немає — але це тимчасово.
                  </p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default NextEvent