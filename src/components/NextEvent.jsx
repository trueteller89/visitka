import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Countdown from './Countdown'
import { formatDate, formatTime, getUpcoming, group } from '../data/events'

function CalendarBadge({ date }) {
  const d = new Date(date)
  const month = new Intl.DateTimeFormat('uk-UA', { month: 'short' }).format(d)
  return (
    <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-accent-soft text-accent">
      <span className="font-display text-2xl leading-none font-semibold">
        {d.getDate()}
      </span>
      <span className="mt-1 text-[11px] font-semibold tracking-wide uppercase">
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
      <section id="next" className="scroll-mt-24 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-3xl border border-line bg-paper p-10 text-center">
          <h2 className="font-display text-2xl font-semibold">Наступна зустріч скоро з’явиться</h2>
          <p className="mt-3 text-muted">
            Стежте за чатом групи — анонс буде тут, щойно ми визначимось із датою.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="next" className="scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2rem] border border-line bg-paper shadow-sm"
        >
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white uppercase">
                <span className="size-1.5 animate-pulse rounded-full bg-white" />
                наступна зустріч
              </span>

              <div className="mt-6 flex items-start gap-4">
                <CalendarBadge date={next.date} />
                <div>
                  <h2 className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
                    {next.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-muted">
                    {formatDate(next.date, { weekday: 'long' })} · {formatTime(next.date)}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-lg leading-relaxed text-muted">{next.summary}</p>

              <dl className="mt-7 space-y-3 text-sm">
                <div className="flex gap-3">
                  <dt className="w-28 shrink-0 font-semibold text-ink">Місце</dt>
                  <dd className="text-muted">{next.place}</dd>
                </div>
                {detailRows(next).slice(0, 3).map((row) => (
                  <div key={row.label} className="flex gap-3">
                    <dt className="w-28 shrink-0 font-semibold text-ink">{row.label}</dt>
                    <dd className="text-muted">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={group.contacts[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
                >
                  Я прийду — записатись
                </a>
                <Link
                  to={`/event/${next.id}`}
                  className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold transition-colors hover:border-ink/40"
                >
                  Деталі події
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 rounded-3xl bg-ink p-6 text-cream sm:p-8">
              <div>
                <p className="text-xs font-semibold tracking-widest text-cream/50 uppercase">
                  До зустрічі залишилось
                </p>
                <div className="mt-5">
                  <Countdown date={next.date} size="lg" />
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs font-semibold tracking-wide text-cream/50 uppercase">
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