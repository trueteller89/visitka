import { group } from '../data/events'

function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-24 px-5 pb-16 sm:px-8 lg:pb-24">
      <div className="paper-texture mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-line bg-paper">
        <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold text-balance sm:text-4xl">
              Прийти на наступну зустріч чи залишитись на лабах - вибір за тобою!
            </h2>
            <p className="mt-4 max-w-xl text-muted">
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {group.contacts.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/15 bg-cream px-5 py-2.5 text-sm font-semibold transition-colors hover:border-ink/40 hover:bg-paper"
                >
                  {contact.label}
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-accent-soft p-6">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              наша адреса
            </p>
            <p className="mt-3 font-display text-lg leading-snug font-semibold">
              {group.university}
            </p>
            <p className="mt-2 text-sm text-muted">
              Поляна
            </p>
            <p className="mt-6 border-t border-accent/15 pt-4 text-xs text-muted">
              {group.since} — {new Date().getFullYear()} · {group.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacts