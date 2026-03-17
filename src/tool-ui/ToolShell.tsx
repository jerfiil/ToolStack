"use client"

import type { ReactNode } from "react"

export function ToolShell({
  title,
  description,
  right,
  children,
}: {
  title: string
  description?: string
  right?: ReactNode
  children: ReactNode
}) {
  return (
    <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
      <div className="p-5 border-b border-slate-200">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-slate-900 truncate">{title}</h3>
            {description ? <p className="text-sm text-slate-500 mt-1">{description}</p> : null}
          </div>
          {right ? <div className="shrink-0">{right}</div> : null}
        </div>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

