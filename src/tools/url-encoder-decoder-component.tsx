"use client"

import { useMemo, useState } from "react"
import { ChevronsRight, Copy, Check, RotateCcw } from "lucide-react"
import { Panel, PillButton, SegmentedTabs, Textarea, ToolShell } from "../tool-ui"

export const toolMeta = {
  title: "URL Encoder / Decoder",
}

type Mode = "encode" | "decode"

const encodeUrl = (raw: string) => encodeURIComponent(raw)

const decodeUrl = (raw: string) => {
  // querystring에서 space가 +로 오는 경우가 많아서 보정
  const normalized = raw.replace(/\+/g, "%20")
  return decodeURIComponent(normalized)
}

async function copyText(text: string) {
  if (!text) return
  await navigator.clipboard.writeText(text)
}

function labelFor(mode: Mode, side: "left" | "right") {
  if (mode === "encode") return side === "left" ? "URL" : "Encoded URL"
  return side === "left" ? "Encoded URL" : "Decoded URL"
}

export default function UrlEncoderDecoderComponent() {
  const [mode, setMode] = useState<Mode>("encode")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const actionLabel = useMemo(() => (mode === "encode" ? "Encode" : "Decode"), [mode])

  const run = () => {
    setCopied(false)
    setError(null)
    try {
      const next = mode === "encode" ? encodeUrl(input) : decodeUrl(input)
      setOutput(next)
    } catch {
      setOutput("")
      setError("변환에 실패했습니다. 입력이 올바른 URL 인코딩 문자열인지 확인해주세요.")
    }
  }

  const reset = () => {
    setInput("")
    setOutput("")
    setError(null)
    setCopied(false)
  }

  const onCopy = async () => {
    setCopied(false)
    try {
      await copyText(output)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1200)
    } catch {
      setCopied(false)
    }
  }

  const switchMode = (next: Mode) => {
    if (next === mode) return
    setMode(next)
    setError(null)
    setCopied(false)
    setInput(output || input)
    setOutput("")
  }

  return (
    <ToolShell
      title="URL Encoder / Decoder"
      description="URL 인코딩/디코딩을 빠르게 변환합니다."
      right={
        <SegmentedTabs
          value={mode}
          onChange={(v) => switchMode(v)}
          options={[
            { value: "encode", label: "Encoder" },
            { value: "decode", label: "Decoder" },
          ]}
        />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-5 items-stretch">
        <Panel title={labelFor(mode, "left")}>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "encode" ? "https://example.com?q=안녕" : "https%3A%2F%2Fexample.com%3Fq%3D%EC%95%88%EB%85%95"}
            className="h-60"
          />
        </Panel>

        <div className="hidden lg:flex items-center justify-center px-1">
          <div className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400">
            <ChevronsRight className="w-5 h-5" />
          </div>
        </div>

        <Panel title={labelFor(mode, "right")}>
          <Textarea value={output} readOnly placeholder="변환 결과가 여기에 표시됩니다." className="h-60" />
        </Panel>
      </div>

      {error && <div className="mt-4 text-sm text-red-600">{error}</div>}

      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <PillButton variant="outline" onClick={reset}>
          <RotateCcw className="w-4 h-4" />
          Reset
        </PillButton>

        <PillButton variant="primary" onClick={run} disabled={!input.trim()}>
          {actionLabel}
          <span className="ml-2">{">"}</span>
        </PillButton>

        <PillButton variant="outline" onClick={onCopy} disabled={!output} className="text-indigo-600">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? "Copied" : "Copy"}
        </PillButton>
      </div>
    </ToolShell>
  )
}

