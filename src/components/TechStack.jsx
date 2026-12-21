const STACK_ITEMS = [
  { name: 'Laravel', badge: 'L', color: 'bg-rose-500 text-white' },
  { name: 'PHP', badge: 'PHP', color: 'bg-indigo-600 text-white' },
  { name: 'JavaScript', badge: 'JS', color: 'bg-amber-400 text-zinc-950' },
  { name: 'React', badge: 'Re', color: 'bg-sky-500 text-white' },
  { name: 'Tailwind CSS', badge: 'TW', color: 'bg-cyan-500 text-white' },
  { name: 'MySQL', badge: 'SQL', color: 'bg-blue-700 text-white' },
  { name: 'Git', badge: 'Git', color: 'bg-orange-600 text-white' },
]

export function TechStack() {
  return (
    <section className="py-6">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Tech stack</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {STACK_ITEMS.map((item) => (
            <div
              key={item.name}
              className="inline-flex items-center gap-2 rounded-md border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <span
                className={`flex h-4 min-w-4 items-center justify-center rounded-xs px-1 font-mono text-[9px] font-bold ${item.color}`}
              >
                {item.badge}
              </span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
