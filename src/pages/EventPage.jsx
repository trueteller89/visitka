import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import Countdown from '../components/Countdown'
import { formatDate, formatTime, getEvent, group } from '../data/events'

function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <p className="font-display text-5xl font-semibold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">Такої події немає в архіві</h1>
      <p className="mt-3 text-muted">Можливо, посилання застаріле.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
      >
        На головну
      </Link>
    </div>
  )
}

function EventPage() {
  const { id } = useParams()
  const event = getEvent(id)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  if (!event) return <NotFound />

  const isUpcoming = event.status === 'upcoming'
  const photos = event.photos ?? []

  return (
    <article>
      <div className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
        >
          <span aria-hidden="true">←</span>
          Усі спогади
        </Link>
      </div>

      <header className="mx-auto grid w-full max-w-6xl gap-8 px-5 pt-6 pb-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase ${
              isUpcoming ? 'bg-accent text-white' : 'bg-ink/5 text-muted'
            }`}
          >
            {isUpcoming ? 'анонс' : 'спогад'} · {formatDate(event.date, { day: undefined, year: undefined })}{' '}
            {new Date(event.date).getFullYear()}
          </span>

          <h1 className="mt-5 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl">
            {event.title}
          </h1>

          <p className="mt-4 text-sm font-medium text-muted">
            {formatDate(event.date, { weekday: 'long' })} · {formatTime(event.date)} · {event.place}
          </p>

          <p className="mt-6 text-lg leading-relaxed text-muted">{event.description}</p>

          {isUpcoming ? (
            <div className="mt-8">
              <p className="text-xs font-semibold tracking-widest text-muted uppercase">
                До зустрічі залишилось
              </p>
              <div className="mt-3">
                <Countdown date={event.date} />
              </div>
              <a
                href={group.contacts[0].href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-accent"
              >
                Записатись у чаті
              </a>
            </div>
          ) : (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent">
              {photos.length} фото в альбомі — натисніть, щоб збільшити
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="group relative cursor-zoom-in overflow-hidden rounded-3xl border border-line bg-paper shadow-sm"
          aria-label="Відкрити фото на весь екран"
        >
          <img
            src={event.cover}
            alt={event.title}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute right-4 bottom-4 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur">
            Збільшити
          </span>
        </button>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.6fr_0.9fr] lg:pb-24">
        <section>
          <h2 className="font-display text-xl font-semibold">Фотоальбом</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.src + index}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-paper"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-3xl border border-line bg-paper p-6">
          <h2 className="font-display text-xl font-semibold">
            {isUpcoming ? 'Деталі зустрічі' : 'Як це було'}
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            {(event.details ?? []).map((detail) => {
              const [label, ...value] = detail.split(':')
              const hasValue = value.join(':').trim().length > 0
              return (
                <li key={detail} className="flex flex-col gap-0.5 border-b border-line/70 pb-3 last:border-0 last:pb-0">
                  {hasValue ? (
                    <>
                      <span className="text-xs font-semibold tracking-wide text-muted uppercase">
                        {label}
                      </span>
                      <span>{value.join(':').trim()}</span>
                    </>
                  ) : (
                    <span>{detail}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </aside>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={photos.map((photo) => ({ src: photo.src, alt: photo.alt }))}
      />
    </article>
  )
}

export default EventPage