import { PROFILE, SKILL_GROUPS } from '../data/portfolio'

export function About() {
  return (
    <section id="about" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              About
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Tentang Saya
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              Saya {PROFILE.name}, seorang {PROFILE.role.toLowerCase()} berbasis di {PROFILE.location}.
              Saya menikmati proses merancang antarmuka yang sederhana di permukaan, namun solid dan
              ekspresif di balik layar.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/70"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
