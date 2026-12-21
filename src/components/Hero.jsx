import { PROFILE } from '../data/portfolio'

export function Hero() {
  return (
    <section id="top" className="pt-12 pb-10 sm:pt-16 sm:pb-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid items-center gap-10 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.12] dark:text-zinc-50">
              {PROFILE.headline}
              <br />
              <span className="text-zinc-800 dark:text-zinc-200">
                Membangun sistem web yang handal.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {PROFILE.bio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center rounded-md bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center sm:col-span-4 sm:items-end">
            <div className="h-44 w-44 overflow-hidden rounded-full border border-stone-200 bg-stone-100 shadow-xs sm:h-52 sm:w-52 dark:border-zinc-800 dark:bg-zinc-900">
              <img
                src="./profile.jpeg"
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
