import type { ReactNode } from 'react'

type SectionProps = {
  title: string
  children: ReactNode
  className?: string
}

export function Section({ title, children, className }: SectionProps) {
  return (
    <section className={className}>
      <div className="flex items-end gap-3">
        <h2 className="text-xs font-semibold tracking-[0.2em] text-neutral-500">{title}</h2>
        <div className="h-px flex-1 bg-neutral-200" />
      </div>
      <div className="mt-3">{children}</div>
    </section>
  )
}

