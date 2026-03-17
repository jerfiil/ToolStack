"use client"

import type { ReactNode } from "react"

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/60">
      <div className="px-4 py-3 border-b border-slate-200 bg-white rounded-t-xl">
        <div className="text-sm font-semibold text-slate-800">{title}</div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

