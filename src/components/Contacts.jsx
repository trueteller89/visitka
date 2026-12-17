import { group } from '../data/events'

function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-28 px-4 pb-14 sm:scroll-mt-24 sm:px-8 sm:pb-16 lg:pb-24">
      <div className="paper-texture mx-auto max-w-6xl overflow-hidden rounded-3xl border border-line bg-paper sm:rounded-[2rem]">
        <div className="grid gap-6 p-6 sm:gap-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-12">
          <div>
            <h2 className="font-display text-2xl leading-tight font-semibold text-balance sm:text-3xl lg:text-4xl">
              Прийти на наступну зустріч чи залишитись на лабах - вибір за тобою!
            </h2>
            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
              {group.contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/15 bg-cream px-5 py-2.5 text-center text-sm font-semibold transition-colors hover:border-ink/40 hover:bg-paper sm:w-auto"
                >
                  {contact.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-accent-soft p-5 sm:rounded-3xl sm:p-6">
            <p className="text-[11px] font-semibold tracking-widest text-accent uppercase sm:text-xs">
              наша адреса
            </p>
            <p className="mt-3 font-display text-base leading-snug font-semibold sm:text-lg">
              {group.university}
            </p>
            <p className="mt-2 text-sm text-muted">
              Поляна
            </p>
            <p className="mt-5 border-t border-accent/15 pt-4 text-xs text-muted sm:mt-6">
              {group.since} — {new Date().getFullYear()} · {group.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacts