import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80 py-6 dark:border-zinc-800/80">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
        <p>
          © {CURRENT_YEAR} {PROFILE.name}
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3 w-3" />
        </a>
      </div>
    </footer>
  )
}
