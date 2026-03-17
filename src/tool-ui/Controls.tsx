"use client"

import type { ReactNode } from "react"

export function FieldLabel({ children }: { children: ReactNode }) {
  return <label className="text-sm font-medium text-slate-700">{children}</label>
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props
  return (
    <input
      {...rest}
      className={[
        "w-full h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-slate-300",
        className ?? "",
      ].join(" ")}
    />
  )
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className, ...rest } = props
  return (
    <textarea
      {...rest}
      className={[
        "w-full resize-none rounded-lg bg-white border border-slate-200 px-3 py-3 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-slate-300 font-mono",
        className ?? "",
      ].join(" ")}
    />
  )
}

export function PillButton({
  variant = "primary",
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "outline" }) {
  const base =
    "h-11 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 transition disabled:opacity-50 disabled:cursor-not-allowed"

  const styles =
    variant === "primary"
      ? "px-10 bg-indigo-600 text-white hover:bg-indigo-500"
      : variant === "secondary"
        ? "px-8 bg-slate-900 text-white hover:bg-slate-800"
        : "px-5 border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"

  return (
    <button {...rest} type={rest.type ?? "button"} className={[base, styles, className ?? ""].join(" ")}>
      {children}
    </button>
  )
}

export function OutlineIconButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      {...rest}
      type={rest.type ?? "button"}
      className={[
        "h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed",
        className ?? "",
      ].join(" ")}
    >
      {children}
    </button>
  )
}

