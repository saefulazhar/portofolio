import { ArrowUpRight, CheckCircle2, FolderGit2, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROJECTS } from '../data/portfolio'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    if (!selectedProject) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject])

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
              Selected Works
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
              Project Pilihan
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
            Klik kartu project untuk melihat detail konsep, highlight fitur, dan teknologi yang digunakan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              id={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg hover:shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700 dark:hover:shadow-black/30 ${
                project.featured ? 'md:col-span-2 md:p-8' : ''
              }`}
            >
              {/* Subtle hover gradient wash */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                        0{index + 1}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${project.badgeColor}`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-5 flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-50">
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-medium text-zinc-500 transition-colors group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                    Lihat detail →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Tutup detail project"
              className="absolute top-5 right-5 rounded-full p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>

            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${selectedProject.badgeColor}`}
            >
              {selectedProject.category} · {selectedProject.year}
            </span>

            <h3
              id="project-modal-title"
              className="mt-4 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {selectedProject.description}
            </p>

            <div className="mt-6">
              <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Highlight
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <a
                href={selectedProject.liveUrl}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={selectedProject.repoUrl}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
