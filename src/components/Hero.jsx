import { motion } from 'framer-motion'
import { getPast, group } from '../data/events'

const covers = getPast()
  .slice(0, 3)
  .map((event) => ({ src: event.cover, alt: event.title, title: event.title }))

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function Hero() {
  return (
    <section className="paper-texture relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:gap-12 sm:px-8 sm:pt-14 sm:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] font-semibold tracking-wide text-muted sm:px-3.5 sm:text-xs">
            <span className="size-2 rounded-full bg-accent" />
            разом з {group.since} року
          </span>

          <h1 className="mt-5 font-display text-[clamp(1.9rem,8.5vw,3.5rem)] leading-[1.08] font-semibold tracking-tight sm:mt-6">
            Ми — {group.shortName}.
            <span className="mt-1.5 block text-accent sm:mt-2">Наша скринька спогадів.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
            {group.motto}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => scrollTo('next')}
              className="cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg sm:w-auto"
            >
              Афіша наступної зустрічі
            </button>
            <button
              type="button"
              onClick={() => scrollTo('memories')}
              className="cursor-pointer rounded-full border border-ink/15 bg-paper px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-ink/40 sm:w-auto"
            >
              Дивитись спогади
            </button>
          </div>

          <dl className="mt-9 grid max-w-lg grid-cols-2 gap-x-5 gap-y-4 sm:mt-10 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-5">
            {group.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-xs font-medium text-muted">{stat.label}</dt>
                <dd className="font-display text-2xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="relative mx-auto mt-2 h-[340px] w-full max-w-sm sm:mt-0 sm:h-[420px] sm:max-w-md lg:h-[480px]"
        >
          {covers.map((cover, index) => (
            <figure
              key={cover.src}
              className={`absolute overflow-hidden rounded-3xl border-4 border-paper bg-paper shadow-xl shadow-ink/15 ${
                index === 0
                  ? 'top-2 left-0 w-[62%] -rotate-6'
                  : index === 1
                    ? 'top-24 right-0 w-[58%] rotate-6'
                    : 'bottom-0 left-[18%] w-[64%] -rotate-2'
              }`}
            >
              <img
                src={cover.src}
                alt={cover.alt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="px-3 py-2 text-xs font-semibold text-muted">
                {cover.title}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Hero