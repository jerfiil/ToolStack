"use client"

import { useMemo, useState } from "react"
import { Check, Copy, RotateCcw } from "lucide-react"
import { ToolShell } from "./ToolShell"
import { SegmentedTabs } from "./SegmentedTabs"
import { Panel } from "./Panel"
import { FieldLabel, PillButton, TextInput, Textarea } from "./Controls"

type Mode = "encrypt" | "decrypt"

async function copyText(text: string) {
  if (!text) return
  await navigator.clipboard.writeText(text)
}

export function HashTool({
  title,
  description,
  hashLabel,
  hashFn,
}: {
  title: string
  description: string
  hashLabel: string
  hashFn: (input: string) => string
}) {
  const [mode, setMode] = useState<Mode>("encrypt")
  const [input, setInput] = useState("")
  const [output, setOutput] = useState("")
  const [verifyHash, setVerifyHash] = useState("")
  const [verifyResult, setVerifyResult] = useState<"idle" | "match" | "mismatch">("idle")
  const [copied, setCopied] = useState(false)

  const actionLabel = useMemo(() => (mode === "encrypt" ? "Encrypt" : "Verify"), [mode])

  const run = () => {
    setCopied(false)
    if (mode === "encrypt") {
      const digest = hashFn(input)
      setOutput(digest)
      setVerifyResult("idle")
      return
    }

    const digest = hashFn(input)
    setOutput(digest)
    if (!verifyHash.trim()) {
      setVerifyResult("idle")
      return
    }
    setVerifyResult(digest.toLowerCase() === verifyHash.trim().toLowerCase() ? "match" : "mismatch")
  }

  const reset = () => {
    setInput("")
    setOutput("")
    setVerifyHash("")
    setVerifyResult("idle")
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

  return (
    <ToolShell
      title={title}
      description={description}
      right={
        <SegmentedTabs
          value={mode}
          onChange={setMode}
          options={[
            { value: "encrypt", label: "Encrypt" },
            { value: "decrypt", label: "Decrypt" },
          ]}
          size="sm"
        />
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Input">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="텍스트를 입력하세요."
            className="h-56"
          />
        </Panel>

        <Panel title="Output">
          <div className="space-y-3">
            <Textarea value={output} readOnly placeholder="결과 해시가 여기에 표시됩니다." className="h-40" />

            {mode === "decrypt" && (
              <div className="space-y-2">
                <FieldLabel>Verify hash (optional)</FieldLabel>
                <TextInput
                  value={verifyHash}
                  onChange={(e) => setVerifyHash(e.target.value)}
                  placeholder={`비교할 ${hashLabel} 해시를 입력하세요.`}
                  className="font-mono"
                />
                {verifyResult !== "idle" && (
                  <div className={["text-sm font-semibold", verifyResult === "match" ? "text-green-700" : "text-red-700"].join(" ")}>
                    {verifyResult === "match" ? "일치합니다." : "일치하지 않습니다."}
                  </div>
                )}
              </div>
            )}
          </div>
        </Panel>
      </div>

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

