import { ArrowUpRight, FolderGit2, Lock, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROJECTS } from '../data/portfolio'

function hasValidUrl(url) {
  return Boolean(url && url !== '#')
}

function ProjectPreview({ projectId }) {
  if (projectId === 'promise-npc') {
    return (
      <div className="flex h-36 flex-col justify-between rounded-md border border-stone-200 bg-stone-100/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>NPC Flow</span>
          <span>QR · ECN</span>
        </div>
        <div className="flex items-center justify-between gap-1.5">
          {['Setup', 'Prod', 'QC', 'Stock'].map((step, i) => (
            <div
              key={step}
              className={`flex-1 rounded border py-1.5 text-center font-mono text-[9px] font-medium ${
                i < 2
                  ? 'border-zinc-300 bg-white text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                  : i === 2
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-stone-200 bg-stone-50 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500'
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="rounded border border-stone-200 bg-zinc-900 px-2.5 py-1.5 font-mono text-[10px] text-zinc-300 dark:border-zinc-800">
          <span className="text-emerald-400">✓</span> Checksheet &amp; Approval Ready
        </div>
      </div>
    )
  }

  if (projectId === 'promise-drawing') {
    return (
      <div className="flex h-36 flex-col justify-between rounded-md border border-stone-200 bg-stone-100/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>Monitoring</span>
          <span>SSO</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'Files', val: '1.2k' },
            { label: 'Rev', val: 'R03' },
            { label: 'Used', val: '64%' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded border border-stone-200 bg-white p-2 text-center dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="text-[9px] text-zinc-400">{stat.label}</p>
              <p className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {stat.val}
              </p>
            </div>
          ))}
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-zinc-800">
          <div className="h-full w-2/3 rounded-full bg-sky-600 dark:bg-sky-400" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-36 flex-col justify-between rounded-md border border-stone-200 bg-stone-100/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
        <span>Financial Checkup</span>
        <span className="text-emerald-600 dark:text-emerald-400">Healthy</span>
      </div>
      <div className="rounded border border-stone-200 bg-zinc-900 p-2.5 font-mono text-[10px] leading-relaxed text-zinc-300 dark:border-zinc-800">
        <div>$ runway --emergency</div>
        <div className="text-emerald-400">&gt; 6.5 months secured</div>
      </div>
      <div className="flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
        <span>Budget &amp; Goals</span>
        <span className="font-mono">82%</span>
      </div>
    </div>
  )
}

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
    <section id="projects" className="py-10">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Featured projects</h2>

        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              id={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex cursor-pointer flex-col justify-between rounded-lg border border-stone-200 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div>
                <ProjectPreview projectId={project.id} />

                <h3 className="mt-4 text-sm font-bold tracking-wide text-zinc-950 uppercase dark:text-zinc-50">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {project.tags.slice(0, 3).join(' · ')}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-zinc-700 transition-colors group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-zinc-100">
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-stone-200 bg-white p-6 shadow-xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Tutup detail project"
              className="absolute top-5 right-5 rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-stone-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {selectedProject.category} · {selectedProject.year}
            </p>

            <h3
              id="project-modal-title"
              className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {selectedProject.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {selectedProject.description}
            </p>

            <div className="mt-6 border-t border-stone-200 pt-5 dark:border-zinc-800">
              <p className="font-mono text-xs tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Fitur Utama
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-zinc-700 dark:text-zinc-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-stone-200 bg-stone-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 dark:border-zinc-800">
              {hasValidUrl(selectedProject.liveUrl) && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {hasValidUrl(selectedProject.repoUrl) && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-stone-300 px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-stone-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>Repository</span>
                </a>
              )}
              {!hasValidUrl(selectedProject.liveUrl) && !hasValidUrl(selectedProject.repoUrl) && (
                <span className="inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Sistem internal / repository privat — demo tersedia saat diskusi.</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
