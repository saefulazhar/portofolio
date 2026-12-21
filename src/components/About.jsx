import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { EXPERIENCE, PROFILE } from '../data/portfolio'

function normalizeExternalUrl(url) {
  if (!url) return '#'
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `https://${url}`
}

export function About() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  }

  return (
    <section
      id="about"
      className="border-t border-stone-200/80 py-14 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: About */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">About</h2>
            <div className="mt-4 flex items-start gap-4">
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Saya {PROFILE.name}, {PROFILE.role} di {PROFILE.location}. Terbiasa membangun sistem
                web end-to-end dengan Laravel, React, dan Tailwind CSS—mulai dari arsitektur
                database hingga antarmuka yang bersih.
              </p>
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-stone-200 bg-stone-100 dark:border-zinc-800 dark:bg-zinc-900">
                <img
                  src="./profile-thumb.jpeg"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Column 2: Experience & Education */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Experience &amp; Education
            </h2>
            <ul className="relative mt-4 space-y-4 border-l border-stone-200 pl-4 dark:border-zinc-800">
              {EXPERIENCE.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[21px] h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-600"
                  />
                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.role}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.organization} · {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div id="contact" className="md:col-span-4">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Contact</h2>
            <p className="mt-4 text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Let&apos;s build something useful.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-stone-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Email Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={normalizeExternalUrl(social.href)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
