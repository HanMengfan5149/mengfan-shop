import type { ReactNode } from 'react'

type PageShellProps = {
  eyebrow: string
  title: string
  description?: string
  children?: ReactNode
}

export default function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
        <h1 className="mt-3 font-display text-2xl leading-tight tracking-tight sm:text-3xl">
          {title}
        </h1>
        {description && <p className="mt-3 text-sm text-mute sm:text-base">{description}</p>}
      </header>
      {children && <div className="mt-8">{children}</div>}
    </section>
  )
}
