import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolio'

export function Hero() {
  return (
    <section id="top" className="relative pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-600 shadow-xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{PROFILE.availability}</span>
        </div>

        <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl sm:leading-[1.08] dark:text-zinc-50">
          {PROFILE.headline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {PROFILE.bio}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 active:translate-y-0 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
          >
            <span>Lihat Project</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-all duration-200 hover:border-zinc-400 hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Subtle interactive index strip */}
        <div className="mt-16 grid gap-3 border-t border-zinc-200/80 pt-8 sm:grid-cols-3 dark:border-zinc-800/80">
          {PROJECTS.map((project, index) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-all duration-200 hover:border-zinc-200 hover:bg-white/80 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/80"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  0{index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {project.title}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{project.category}</p>
                </div>
              </div>
              <Sparkles className="h-3.5 w-3.5 text-zinc-300 transition-colors group-hover:text-zinc-700 dark:text-zinc-700 dark:group-hover:text-zinc-300" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
