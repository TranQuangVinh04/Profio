import avatar from './assets/avatar.svg'
import { Icon } from './components/Icon'
import { Section } from './components/Section'
import { Tag } from './components/Tag'
import { profile } from './data/profile'

function App() {
  return (
    <div className="print-exact min-h-dvh bg-neutral-100 p-4 sm:p-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200 transition-transform duration-300 md:hover:-translate-y-1 print:shadow-none print:ring-0">
        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr]">
          {/* Sidebar */}
          <aside className="bg-[#b98a73] px-6 py-8 text-white md:min-h-[900px]">
            <div className="flex items-center gap-4 md:block">
              <img
                src={avatar}
                alt={`${profile.name} avatar`}
                className="h-20 w-20 rounded-full ring-2 ring-white/40 md:h-36 md:w-36"
              />
              <div className="md:mt-6">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex w-full items-center justify-center rounded-full bg-black/70 px-5 py-2 text-sm font-semibold tracking-wider no-underline transition-colors duration-200 hover:bg-black/80"
                >
                  {profile.contactCtaLabel}
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Icon name="phone" className="mt-0.5 size-4 text-white/90" />
                <span className="text-white/95">{profile.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="mail" className="mt-0.5 size-4 text-white/90" />
                <a className="text-white/95 transition-opacity hover:opacity-90" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="link" className="mt-0.5 size-4 text-white/90" />
                <a
                  className="text-white/95 transition-opacity hover:opacity-90"
                  href={profile.website.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.website.display ?? profile.website.href}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="github" className="mt-0.5 size-4 text-white/90" />
                <a
                  className="text-white/95 transition-opacity hover:opacity-90"
                  href={profile.github.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.github.display ?? profile.github.href}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="pin" className="mt-0.5 size-4 text-white/90" />
                <span className="text-white/95">{profile.location}</span>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="rounded-full bg-black/60 px-4 py-2 text-center text-sm font-bold tracking-widest">
                HỌC VẤN
              </h3>
              <div className="mt-4 space-y-3">
                {profile.education.map((ed) => (
                  <div key={`${ed.school}-${ed.time}`}>
                    <div className="text-sm font-semibold">{ed.degree}</div>
                    <div className="text-sm text-white/90">{ed.school}</div>
                    <div className="text-xs text-white/80">{ed.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="rounded-full bg-black/60 px-4 py-2 text-center text-sm font-bold tracking-widest">
                KỸ NĂNG
              </h3>
              <div className="mt-4 space-y-4">
                {profile.skills.map((g) => (
                  <div key={g.group}>
                    <div className="text-sm font-semibold text-white/95">{g.group}</div>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/90">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main */}
          <main className="px-6 py-8 sm:px-10 sm:py-10">
            <header>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#5b3a2f] motion-safe:animate-fade-up sm:text-5xl">
                {profile.name}
              </h1>
              <div className="mt-2 text-sm uppercase tracking-[0.25em] text-neutral-500 motion-safe:animate-fade-up motion-safe:[animation-delay:80ms]">
                {profile.title}
              </div>
            </header>

            <div className="mt-8 space-y-10">
              <Section title="GIỚI THIỆU" className="motion-safe:animate-fade-up motion-safe:[animation-delay:140ms]">
                <div className="space-y-2 text-sm leading-6 text-neutral-700">
                  {profile.summary.map((s) => (
                    <p key={s}>{s}</p>
                  ))}
                </div>
              </Section>

              <Section title="KINH NGHIỆM LÀM VIỆC" className="motion-safe:animate-fade-up motion-safe:[animation-delay:200ms]">
                <div className="space-y-6">
                  {profile.experience.map((ex) => (
                    <div key={`${ex.company}-${ex.time}`} className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">
                          {ex.role} — {ex.company}
                        </div>
                        {ex.notes?.length ? (
                          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-700">
                            {ex.notes.map((n) => (
                              <li key={n}>{n}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                      <div className="text-sm text-neutral-500 sm:text-right">{ex.time}</div>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="DỰ ÁN NỔI BẬT" className="motion-safe:animate-fade-up motion-safe:[animation-delay:260ms]">
                <div className="space-y-8">
                  {profile.projects.map((p) => (
                    <article
                      key={`${p.name}-${p.time}`}
                      className="-m-3 space-y-2 rounded-xl p-3 transition-colors duration-200 hover:bg-neutral-50"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <div>
                          <div className="text-sm font-semibold text-neutral-900">{p.name}</div>
                          <div className="text-sm text-neutral-600">{p.subtitle}</div>
                        </div>
                        <div className="text-sm text-neutral-500">{p.time}</div>
                      </div>

                      <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-neutral-700">
                        {p.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>

                      {p.stack?.length ? (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {p.stack.map((s) => (
                            <Tag key={s}>{s}</Tag>
                          ))}
                        </div>
                      ) : null}
                    </article>
                  ))}
                </div>
              </Section>

              <Section title="MỤC TIÊU NGHỀ NGHIỆP" className="motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
                <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-neutral-700">
                  {profile.goals.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </Section>
            </div>

            <footer className="mt-10 border-t border-neutral-200 pt-6 text-xs text-neutral-500">
              <div className="flex flex-wrap items-center justify-between gap-2">
               
              </div>
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
