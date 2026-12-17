import { useEffect, useState } from 'react'

const pad = (value) => String(value).padStart(2, '0')

const getParts = (target, now) => {
  const diff = Math.max(0, new Date(target) - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
  }
}

const labels = [
  ['days', ['день', 'дні', 'днів']],
  ['hours', ['година', 'години', 'годин']],
  ['minutes', ['хвилина', 'хвилини', 'хвилин']],
  ['seconds', ['секунда', 'секунди', 'секунд']],
]

const plural = (value, forms) => {
  const mod10 = value % 10
  const mod100 = value % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1]
  return forms[2]
}

function Countdown({ date, size = 'md' }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const parts = getParts(date, now)

  const cellClass =
    size === 'lg'
      ? 'min-w-0 rounded-xl px-1.5 py-2 text-xl sm:min-w-20 sm:rounded-2xl sm:px-3 sm:py-3 sm:text-4xl'
      : 'min-w-0 rounded-lg px-1.5 py-2 text-lg sm:min-w-16 sm:rounded-xl sm:px-2.5 sm:text-3xl'

  return (
    <div className="grid w-full grid-cols-4 gap-1.5 sm:inline-grid sm:w-auto sm:gap-3">
      {labels.map(([key, forms]) => (
        <div
          key={key}
          className={`${cellClass} flex flex-col items-center bg-ink text-center text-cream shadow-sm`}
        >
          <span className="font-display font-semibold tabular-nums">
            {pad(parts[key])}
          </span>
          <span className="mt-0.5 text-[9px] font-medium tracking-wide text-cream/60 uppercase sm:text-[10px]">
            {plural(parts[key], forms)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default Countdown