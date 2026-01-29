import { profile } from './data/profile'

function App() {
  const brand = profile.brand ?? profile.name

  return (
    <div className="min-h-dvh bg-slate-950 text-white selection:bg-emerald-400/30 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <a href="#home" className="text-base font-extrabold tracking-tight no-underline hover:no-underline">
            {brand}
          </a>

          <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            {profile.nav.map((it) => (
              <a key={it.href} href={it.href} className="no-underline transition-colors hover:text-white">
                {it.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold no-underline transition hover:bg-white/10"
            >
              Liên hệ ngay
            </a>
            {profile.cv ? (
              <a
                href={profile.cv.href}
                download={profile.cv.href.startsWith('/') ? true : undefined}
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 no-underline transition hover:bg-emerald-300"
              >
                {profile.cv.label}
              </a>
            ) : null}
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:pb-20 sm:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-[1.3fr_0.7fr]">
            <div className="space-y-6">
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Xin chào, tôi là</div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{profile.name}</h1>
              <div className="text-lg font-semibold text-white/90 sm:text-xl">{profile.headline}</div>
              <div className="space-y-1 text-sm leading-6 text-white/70 sm:text-base">
                {profile.introLines.map((l) => (
                  <div key={l}>{l}</div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 no-underline transition hover:bg-white/90"
                >
                  Liên hệ ngay
                </a>
                {profile.cv ? (
                  <a
                    href={profile.cv.href}
                    download={profile.cv.href.startsWith('/') ? true : undefined}
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/0 px-6 py-3 text-sm font-semibold text-white no-underline transition hover:bg-white/10"
                  >
                    {profile.cv.label}
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/0 p-6">
              <div className="rounded-2xl bg-white/5 p-5">
                <div className="text-sm font-semibold text-white/80">Thông tin nhanh</div>
                <div className="mt-4 space-y-3 text-sm text-white/70">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">Email</span>
                    <a className="truncate no-underline hover:underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">SĐT</span>
                    <span className="truncate">{profile.phone}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">Khu vực</span>
                    <span className="truncate">{profile.location}</span>
                  </div>
                  {profile.github ? (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white/50">GitHub</span>
                      <a className="truncate no-underline hover:underline" href={profile.github.href} target="_blank" rel="noreferrer">
                        {profile.github.display ?? profile.github.href}
                      </a>
                    </div>
                  ) : null}
                  {profile.website ? (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-white/50">Website</span>
                      <a className="truncate no-underline hover:underline" href={profile.website.href} target="_blank" rel="noreferrer">
                        {profile.website.display ?? profile.website.href}
                      </a>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <div className="flex items-end justify-between gap-6">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Giới thiệu</div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Về bản thân</h2>
              </div>
              {profile.about.education.gpa ? (
                <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 sm:block">
                  <div className="text-white/50">GPA</div>
                  <div className="text-lg font-bold text-white">{profile.about.education.gpa}</div>
                </div>
              ) : null}
            </div>

            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-sm font-semibold text-white">Học vấn</div>
                  <div className="mt-4 space-y-2 text-sm text-white/75">
                    <div className="text-white/60">{profile.about.education.time}</div>
                    <div className="text-base font-semibold text-white">{profile.about.education.major}</div>
                    <div className="text-white/80">{profile.about.education.school}</div>
                    {profile.about.education.highlights ? (
                      <div className="pt-2 text-white/70">{profile.about.education.highlights}</div>
                    ) : null}
                  </div>
                </div>

                {profile.about.experience?.length ? (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">Kinh nghiệm làm việc</div>
                    <div className="mt-4 space-y-4 text-sm text-white/75">
                      {profile.about.experience.map((e) => (
                        <div key={`${e.company}-${e.time}`} className="space-y-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="font-semibold text-white/90">{e.company}</div>
                            <div className="text-xs text-white/55">{e.time}</div>
                          </div>
                          <div className="text-white/70">{e.role}</div>
                          {e.details?.length ? (
                            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/70">
                              {e.details.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="space-y-6">
                {profile.about.summary?.length ? (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">Giới thiệu</div>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/75">
                      {profile.about.summary.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {profile.about.objectives?.length ? (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">Mục tiêu nghề nghiệp</div>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/75">
                      {profile.about.objectives.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {profile.about.activities?.length ? (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <div className="text-sm font-semibold text-white">{profile.about.activities[0]?.title ?? 'Khác'}</div>
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/75">
                      {profile.about.activities.flatMap((g) => g.items).map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Kỹ năng chuyên môn</div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Tech Stack & Expertise Level</h2>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {profile.skills.map((s) => (
                <div key={s.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-semibold text-white">{s.name}</div>
                    <div className="text-sm font-semibold text-white/70">{s.level}%</div>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-emerald-400" style={{ width: `${Math.max(0, Math.min(100, s.level))}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {profile.skillGroups?.length ? (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {profile.skillGroups.map((g) => (
                  <div key={g.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                    <div className="text-sm font-semibold text-white">{g.title}</div>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/75">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Dự án</div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Dự án tiêu biểu</h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {profile.projects.map((p) => (
                <article key={`${p.name}-${p.time}`} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-white">{p.name}</h3>
                      <div className="text-sm text-white/70">
                        Role: <span className="font-semibold text-white/85">{p.role}</span> ({p.time})
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-white/75">{p.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {(p.demo || p.github) ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {p.demo ? (
                        <a
                          href={p.demo.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 no-underline transition hover:bg-white/90"
                        >
                          {p.demo.label}
                        </a>
                      ) : null}
                      {p.github ? (
                        <a
                          href={p.github.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/0 px-5 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-white/10"
                        >
                          {p.github.label}
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/60">Liên hệ</div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Thông tin liên hệ</h2>
            {profile.contact.note ? <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">{profile.contact.note}</p> : null}

            <div className="mt-10 grid gap-8 md:grid-cols-[1fr_320px]">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="space-y-4 text-sm text-white/75">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">Email</span>
                    <a className="no-underline hover:underline" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">SĐT</span>
                    <span>{profile.phone}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white/50">Khu vực</span>
                    <span>{profile.location}</span>
                  </div>
                </div>

                {profile.contact.googleForm ? (
                  <div className="mt-6">
                    <div className="text-sm font-semibold text-white">Gửi tin nhắn (Google Form)</div>
                    <div className="mt-2 text-sm text-white/65">Form sẽ mở trong tab mới để đảm bảo bảo mật.</div>
                    <a
                      href={profile.contact.googleForm.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 no-underline transition hover:bg-emerald-300"
                    >
                      {profile.contact.googleForm.label}
                    </a>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold text-white">QR Code</div>
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white p-3">
                  {profile.contact.qr ? (
                    <img src={profile.contact.qr.src} alt={profile.contact.qr.alt} className="h-auto w-full" />
                  ) : (
                    <div className="text-sm text-slate-900">Chưa có QR</div>
                  )}
                </div>
                <div className="mt-3 text-xs text-white/60">Bạn có thể thay bằng ảnh QR thật trong thư mục `public/`.</div>
              </div>
            </div>

            <footer className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">{profile.footer.copyright}</footer>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
