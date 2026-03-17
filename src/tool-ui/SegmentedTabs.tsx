"use client"

export type TabOption<T extends string> = {
  value: T
  label: string
}

export function SegmentedTabs<T extends string>({
  value,
  onChange,
  options,
  size = "md",
}: {
  value: T
  onChange: (v: T) => void
  options: TabOption<T>[]
  size?: "sm" | "md"
}) {
  const height = size === "sm" ? "h-9" : "h-10"
  const px = size === "sm" ? "px-3" : "px-4"

  return (
    <div className="inline-flex rounded-xl bg-slate-100 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={[
            height,
            px,
            "rounded-lg text-sm font-semibold transition",
            value === o.value ? "bg-indigo-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900",
          ].join(" ")}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

