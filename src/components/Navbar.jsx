import { Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-300 bg-white font-mono text-xs font-medium shadow-xs transition-transform duration-300 group-hover:-rotate-6 dark:border-zinc-700 dark:bg-zinc-900">
            P.
          </span>
          <span>{PROFILE.name}</span>
        </a>

        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 text-sm text-zinc-600 sm:flex dark:text-zinc-400">
            <a
              href="#projects"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Projects
            </a>
            <a
              href="#about"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              About
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-100"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-indigo-500" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
