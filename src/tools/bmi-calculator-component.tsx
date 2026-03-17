"use client"

import { useState } from "react"
import type React from "react"
import { Activity } from "lucide-react"
import { FieldLabel, Panel, PillButton, SegmentedTabs, TextInput, ToolShell } from "../tool-ui"

export const toolMeta = {
  title: "BMI 계산기",
}

type BmiResult = {
  bmi: string
  category: string
  color: string
  advice: string
  progress: number
  idealWeightMin: string
  idealWeightMax: string
}

export default function BmiCalculatorComponent() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [unit, setUnit] = useState<"metric" | "imperial">("metric")
  const [result, setResult] = useState<BmiResult | null>(null)

  const calculateBMI = () => {
    let heightInM = Number.parseFloat(height)
    let weightInKg = Number.parseFloat(weight)

    if (!heightInM || !weightInKg) return

    // 단위 변환
    if (unit === "imperial") {
      heightInM = heightInM * 0.0254 // 인치를 미터로
      weightInKg = weightInKg * 0.453592 // 파운드를 킬로그램으로
    } else {
      heightInM = heightInM / 100 // 센티미터를 미터로
    }

    const bmi = weightInKg / (heightInM * heightInM)

    let category = ""
    let color = ""
    let advice = ""
    let progress = 0

    if (bmi < 18.5) {
      category = "저체중"
      color = "text-blue-600"
      advice = "체중 증가가 필요할 수 있습니다. 의사와 상담하세요."
      progress = (bmi / 18.5) * 25
    } else if (bmi < 25) {
      category = "정상체중"
      color = "text-green-600"
      advice = "건강한 체중을 유지하고 있습니다!"
      progress = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25
    } else if (bmi < 30) {
      category = "과체중"
      color = "text-yellow-600"
      advice = "체중 감량을 고려해보세요. 균형 잡힌 식단과 운동이 도움됩니다."
      progress = 50 + ((bmi - 25) / (30 - 25)) * 25
    } else {
      category = "비만"
      color = "text-red-600"
      advice = "건강을 위해 체중 감량이 필요합니다. 전문가와 상담하세요."
      progress = 75 + Math.min(((bmi - 30) / 10) * 25, 25)
    }

    // 이상적인 체중 범위 계산
    const idealWeightMin = 18.5 * (heightInM * heightInM)
    const idealWeightMax = 24.9 * (heightInM * heightInM)

    setResult({
      bmi: bmi.toFixed(1),
      category,
      color,
      advice,
      progress,
      idealWeightMin: idealWeightMin.toFixed(1),
      idealWeightMax: idealWeightMax.toFixed(1),
    })
  }

  return (
    <ToolShell
      title="BMI 계산기"
      description="체질량지수(BMI)를 계산하고 범위를 확인합니다."
      right={
        <div className="flex items-center gap-3">
          <SegmentedTabs
            value={unit}
            onChange={setUnit}
            options={[
              { value: "metric", label: "미터법" },
              { value: "imperial", label: "야드파운드" },
            ]}
            size="sm"
          />
          <Activity className="w-5 h-5 text-slate-500" />
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Input">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <FieldLabel>키 {unit === "metric" ? "(cm)" : "(inch)"}</FieldLabel>
                <TextInput
                  type="number"
                  placeholder={unit === "metric" ? "170" : "67"}
                  value={height}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setHeight(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <FieldLabel>몸무게 {unit === "metric" ? "(kg)" : "(lbs)"}</FieldLabel>
                <TextInput
                  type="number"
                  placeholder={unit === "metric" ? "70" : "154"}
                  value={weight}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setWeight(e.target.value)}
                />
              </div>
            </div>

            <PillButton variant="primary" onClick={calculateBMI} disabled={!height || !weight} className="w-full">
              BMI 계산하기
              <span className="ml-1">{">"}</span>
            </PillButton>
          </div>
        </Panel>

        <Panel title="Output">
          {!result ? (
            <div className="text-sm text-slate-500">키와 몸무게를 입력하고 “BMI 계산하기”를 눌러주세요.</div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="p-5">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-slate-900">{result.bmi}</div>
                    <div className={`text-lg font-semibold ${result.color}`}>{result.category}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-medium text-slate-700">BMI 범위</div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                  <div
                    className="h-full bg-slate-900"
                    style={{ width: `${Math.max(0, Math.min(100, result.progress))}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>저체중</span>
                  <span>정상</span>
                  <span>과체중</span>
                  <span>비만</span>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="p-5">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-900">건강 조언</h4>
                    <p className="text-sm text-slate-600">{result.advice}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="p-5">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-slate-900">이상적인 체중 범위</h4>
                    <p className="text-sm text-slate-700">
                      {result.idealWeightMin}kg - {result.idealWeightMax}kg
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </ToolShell>
  )
}
