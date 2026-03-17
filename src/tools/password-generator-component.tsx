"use client"

import { useState } from "react"
import { Key, Copy, RefreshCw } from "lucide-react"
import { FieldLabel, Panel, PillButton, TextInput, ToolShell } from "../tool-ui"

export const toolMeta = {
  title: "비밀번호 생성기",
}

export default function PasswordGeneratorComponent() {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(12)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)

  const generatePassword = () => {
    let charset = ""
    if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (includeLowercase) charset += "abcdefghijklmnopqrstuvwxyz"
    if (includeNumbers) charset += "0123456789"
    if (includeSymbols) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?"

    if (!charset) return

    let result = ""
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length))
    }
    setPassword(result)
  }

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
  }

  const getPasswordStrength = () => {
    if (!password) return { level: 0, text: "없음", color: "gray" }

    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 12) score++
    if (/[a-z]/.test(password)) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++

    if (score <= 2) return { level: 1, text: "약함", color: "red" }
    if (score <= 4) return { level: 2, text: "보통", color: "yellow" }
    return { level: 3, text: "강함", color: "green" }
  }

  const strength = getPasswordStrength()

  return (
    <ToolShell
      title="비밀번호 생성기"
      description="옵션을 조합해 안전한 비밀번호를 생성합니다."
      right={<Key className="w-5 h-5 text-slate-500" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Options">
          <div className="space-y-4">
            <div className="space-y-2">
              <FieldLabel>비밀번호 길이: {length}자</FieldLabel>
              <input
                type="range"
                min={4}
                max={50}
                step={1}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">대문자 포함 (A-Z)</span>
                <input
                  type="checkbox"
                  checked={includeUppercase}
                  onChange={(e) => setIncludeUppercase(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">소문자 포함 (a-z)</span>
                <input
                  type="checkbox"
                  checked={includeLowercase}
                  onChange={(e) => setIncludeLowercase(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">숫자 포함 (0-9)</span>
                <input
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">특수문자 포함</span>
                <input
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="h-4 w-4 accent-slate-900"
                />
              </div>
            </div>

            <PillButton
              variant="primary"
              onClick={generatePassword}
              disabled={!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols}
              className="w-full"
            >
              <RefreshCw className="size-4" />
              비밀번호 생성
            </PillButton>
          </div>
        </Panel>

        <Panel title="Result">
          {!password ? (
            <div className="text-sm text-slate-500">옵션을 선택한 뒤 “비밀번호 생성”을 눌러주세요.</div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <FieldLabel>생성된 비밀번호</FieldLabel>
                <div className="flex gap-2">
                  <TextInput value={password} readOnly className="font-mono bg-slate-50" />
                  <button
                    type="button"
                    onClick={copyPassword}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700"
                    aria-label="비밀번호 복사"
                    title="복사"
                  >
                    <Copy className="size-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <FieldLabel>비밀번호 강도</FieldLabel>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        strength.color === "red"
                          ? "bg-red-500 w-1/3"
                          : strength.color === "yellow"
                            ? "bg-yellow-500 w-2/3"
                            : strength.color === "green"
                              ? "bg-green-500 w-full"
                              : "bg-slate-400 w-0"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      strength.color === "red"
                        ? "text-red-600"
                        : strength.color === "yellow"
                          ? "text-yellow-600"
                          : strength.color === "green"
                            ? "text-green-600"
                            : "text-slate-500"
                    }`}
                  >
                    {strength.text}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </ToolShell>
  )
}
