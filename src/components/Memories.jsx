import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDate, getPast } from '../data/events'

const allEvents = getPast()
const years = [...new Set(allEvents.map((event) => new Date(event.date).getFullYear()))]

function Memories() {
  const [year, setYear] = useState('all')

  const visible = useMemo(
    () =>
      year === 'all'
        ? allEvents
        : allEvents.filter((event) => new Date(event.date).getFullYear() === Number(year)),
    [year],
  )

  return (
    <section id="memories" className="scroll-mt-28 border-y border-line/70 bg-paper/60 px-4 py-14 sm:scroll-mt-24 sm:px-8 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              архів
            </p>
            <h2 className="mt-2.5 font-display text-2xl leading-tight font-semibold text-balance sm:mt-3 sm:text-3xl lg:text-4xl">
              Спогади, які ви б хотіли забути, але ваші одногрупники не дозволять цього
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
              Кожна картка — окрема історія з фото. Натисніть, щоб пригадати ці ригатєкі
            </p>
          </div>

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            <button
              type="button"
              onClick={() => setYear('all')}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                year === 'all'
                  ? 'bg-ink text-cream'
                  : 'border border-line bg-paper text-muted hover:border-ink/30 hover:text-ink'
              }`}
            >
              Усі
            </button>
            {years.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setYear(item)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  year === item
                    ? 'bg-ink text-cream'
                    : 'border border-line bg-paper text-muted hover:border-ink/30 hover:text-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {visible.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-sm transition-shadow hover:shadow-xl hover:shadow-ink/10"
            >
              <Link to={`/event/${event.id}`} className="flex h-full flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={event.cover}
                    alt={event.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-cream backdrop-blur">
                    {formatDate(event.date, { year: undefined })} {new Date(event.date).getFullYear()}
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                    {event.photos?.length ?? 0} фото
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg leading-snug font-semibold">
                    {event.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {event.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Дивитись спогад
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-10 rounded-3xl border border-dashed border-line bg-paper p-10 text-center text-muted">
            Спогадів нема
          </p>
        )}
      </div>
    </section>
  )
}

export default Memories