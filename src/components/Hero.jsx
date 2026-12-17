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
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold tracking-wide text-muted">
            <span className="size-2 rounded-full bg-accent" />
            разом з {group.since} року
          </span>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            Ми — {group.shortName}.
            <span className="mt-2 block text-accent">Наша скринька спогадів.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {group.motto}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollTo('next')}
              className="cursor-pointer rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-accent hover:shadow-lg"
            >
              Афіша наступної зустрічі
            </button>
            <button
              type="button"
              onClick={() => scrollTo('memories')}
              className="cursor-pointer rounded-full border border-ink/15 bg-paper px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-ink/40"
            >
              Дивитись спогади
            </button>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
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
          className="relative mx-auto hidden h-[420px] w-full max-w-md sm:block lg:h-[480px]"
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