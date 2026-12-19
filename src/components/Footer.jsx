import { PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-8 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
        <p>
          © {CURRENT_YEAR} {PROFILE.name}. Dibuat dengan React & Tailwind CSS.
        </p>
        <p className="font-mono">Light / Dark Ready</p>
      </div>
    </footer>
  )
}
