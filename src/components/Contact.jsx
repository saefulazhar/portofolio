import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/portfolio'

export function Contact() {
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
    <section id="contact" className="border-t border-zinc-200/80 py-20 dark:border-zinc-800/80">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-3xl border border-zinc-200 bg-white/90 p-8 sm:p-12 dark:border-zinc-800 dark:bg-zinc-900/80">
          <p className="font-mono text-xs tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
            Contact
          </p>
          <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            Punya ide menarik atau ingin berkolaborasi?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            Silakan kirim pesan lewat email atau terhubung melalui salah satu platform di bawah ini.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Salin Email</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
