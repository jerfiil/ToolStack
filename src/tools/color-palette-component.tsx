"use client"

import { useState } from "react"
import { Palette, Copy, RefreshCw } from "lucide-react"
import { FieldLabel, Panel, PillButton, TextInput, ToolShell } from "../tool-ui"

export const toolMeta = {
  title: "색상 도구",
}

export default function ColorPaletteComponent() {
  const [hexColor, setHexColor] = useState("#3b82f6")
  const [rgbColor, setRgbColor] = useState("")
  const [hslColor, setHslColor] = useState("")
  const [randomColors, setRandomColors] = useState<string[]>([])

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null
  }

  const hexToHsl = (hex: string) => {
    const rgb = hexToRgb(hex)
    if (!rgb) return null

    const r = rgb.r / 255
    const g = rgb.g / 255
    const b = rgb.b / 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0,
      s = 0,
      l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    }
  }

  const updateColors = (hex: string) => {
    setHexColor(hex)
    const rgb = hexToRgb(hex)
    const hsl = hexToHsl(hex)

    if (rgb) {
      setRgbColor(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)
    }

    if (hsl) {
      setHslColor(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)
    }
  }

  const generateRandomColors = () => {
    const colors = []
    for (let i = 0; i < 8; i++) {
      const randomColor =
        "#" +
        Math.floor(Math.random() * 16777215)
          .toString(16)
          .padStart(6, "0")
      colors.push(randomColor)
    }
    setRandomColors(colors)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <ToolShell
      title="색상 도구"
      description="HEX/RGB/HSL 변환과 랜덤 팔레트 생성을 제공합니다."
      right={<Palette className="w-5 h-5 text-slate-500" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Converter">
          <div className="space-y-4">
            <div className="space-y-2">
              <FieldLabel>색상 선택</FieldLabel>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={hexColor}
                  onChange={(e) => updateColors(e.target.value)}
                  className="w-16 h-10 rounded border border-slate-200 bg-white"
                />
                <TextInput
                  value={hexColor}
                  onChange={(e) => updateColors(e.target.value)}
                  placeholder="#000000"
                  className="font-mono"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-12 text-sm font-medium text-slate-700">HEX:</div>
                <TextInput value={hexColor} readOnly className="font-mono bg-slate-50" />
                <button
                  type="button"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700"
                  onClick={() => copyToClipboard(hexColor)}
                  aria-label="HEX 복사"
                  title="복사"
                >
                  <Copy className="size-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-12 text-sm font-medium text-slate-700">RGB:</div>
                <TextInput value={rgbColor} readOnly className="font-mono bg-slate-50" />
                <button
                  type="button"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => copyToClipboard(rgbColor)}
                  disabled={!rgbColor}
                  aria-label="RGB 복사"
                  title="복사"
                >
                  <Copy className="size-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-12 text-sm font-medium text-slate-700">HSL:</div>
                <TextInput value={hslColor} readOnly className="font-mono bg-slate-50" />
                <button
                  type="button"
                  className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50 text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => copyToClipboard(hslColor)}
                  disabled={!hslColor}
                  aria-label="HSL 복사"
                  title="복사"
                >
                  <Copy className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="Preview & Palette">
          <div className="space-y-4">
            <div className="space-y-2">
              <FieldLabel>색상 미리보기</FieldLabel>
              <div className="w-full h-32 rounded-lg border border-slate-200" style={{ backgroundColor: hexColor }} />
            </div>

            <div className="flex items-center justify-between">
              <FieldLabel>랜덤 색상 팔레트</FieldLabel>
              <PillButton variant="outline" onClick={generateRandomColors} className="h-10 px-4 rounded-md">
                <RefreshCw className="size-4" />
                새로 생성
              </PillButton>
            </div>

            {randomColors.length > 0 ? (
              <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                {randomColors.map((color, index) => (
                  <button
                    key={index}
                    type="button"
                    className="space-y-2 text-left"
                    onClick={() => updateColors(color)}
                    title={`클릭하여 ${color} 선택`}
                  >
                    <div className="w-full h-16 rounded border border-slate-200" style={{ backgroundColor: color }} />
                    <div className="text-xs text-center font-mono text-slate-700">{color}</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-sm text-slate-500">“새로 생성”을 눌러 팔레트를 만들어보세요.</div>
            )}
          </div>
        </Panel>
      </div>
    </ToolShell>
  )
}
