"use client"

import { useState } from "react"
import type React from "react"
import { Calendar } from "lucide-react"
import { FieldLabel, Panel, PillButton, SegmentedTabs, TextInput, ToolShell } from "../tool-ui"

export const toolMeta = {
  title: "날짜 계산기",
}

type DdayResult = {
  type: "dday"
  days: number
  targetDate: string
  isPast: boolean
}

type DifferenceResult = {
  type: "difference"
  days: number
  weeks: number
  months: number
  years: number
  startDate: string
  endDate: string
}

type NextBirthday = {
  date: string
  daysLeft: number
}

type AgeResult = {
  type: "age"
  exactAge: number
  totalDays: number
  totalMonths: number
  birthDate: string
  nextBirthday: NextBirthday
}

type DateCalcResult = DdayResult | DifferenceResult | AgeResult

export default function DateCalculatorComponent() {
  const [calculationType, setCalculationType] = useState<"dday" | "difference" | "age">("dday")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [result, setResult] = useState<DateCalcResult | null>(null)

  const calculateDate = () => {
    const today = new Date()

    if (calculationType === "dday" && endDate) {
      const targetDate = new Date(endDate)
      const diffTime = targetDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      setResult({
        type: "dday",
        days: diffDays,
        targetDate: targetDate.toLocaleDateString("ko-KR"),
        isPast: diffDays < 0,
      })
    } else if (calculationType === "difference" && startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      const diffWeeks = Math.floor(diffDays / 7)
      const diffMonths = Math.floor(diffDays / 30.44)
      const diffYears = Math.floor(diffDays / 365.25)

      setResult({
        type: "difference",
        days: diffDays,
        weeks: diffWeeks,
        months: diffMonths,
        years: diffYears,
        startDate: start.toLocaleDateString("ko-KR"),
        endDate: end.toLocaleDateString("ko-KR"),
      })
    } else if (calculationType === "age" && birthDate) {
      const birth = new Date(birthDate)
      const ageInMs = today.getTime() - birth.getTime()
      const ageInDays = Math.floor(ageInMs / (1000 * 60 * 60 * 24))
      const ageInMonths = Math.floor(ageInDays / 30.44)

      // 정확한 만 나이 계산
      let exactAge = today.getFullYear() - birth.getFullYear()
      const monthDiff = today.getMonth() - birth.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        exactAge--
      }

      setResult({
        type: "age",
        exactAge,
        totalDays: ageInDays,
        totalMonths: ageInMonths,
        birthDate: birth.toLocaleDateString("ko-KR"),
        nextBirthday: getNextBirthday(birth),
      })
    }
  }

  const getNextBirthday = (birthDate: Date) => {
    const today = new Date()
    const thisYear = today.getFullYear()
    let nextBirthday = new Date(thisYear, birthDate.getMonth(), birthDate.getDate())

    if (nextBirthday < today) {
      nextBirthday = new Date(thisYear + 1, birthDate.getMonth(), birthDate.getDate())
    }

    const diffTime = nextBirthday.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    return {
      date: nextBirthday.toLocaleDateString("ko-KR"),
      daysLeft: diffDays,
    }
  }

  return (
    <ToolShell
      title="날짜 계산기"
      description="D-day, 날짜 차이, 만 나이를 계산합니다."
      right={
        <div className="flex items-center gap-3">
          <SegmentedTabs
            value={calculationType}
            onChange={(v) => setCalculationType(v)}
            options={[
              { value: "dday", label: "D-day" },
              { value: "difference", label: "Difference" },
              { value: "age", label: "Age" },
            ]}
            size="sm"
          />
          <Calendar className="w-5 h-5 text-slate-500" />
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel title="Input">
          <div className="space-y-4">
            {calculationType === "dday" && (
              <div className="space-y-2">
                <FieldLabel>목표 날짜</FieldLabel>
                <TextInput
                  type="date"
                  value={endDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
                />
              </div>
            )}

            {calculationType === "difference" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FieldLabel>시작 날짜</FieldLabel>
                  <TextInput
                    type="date"
                    value={startDate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <FieldLabel>종료 날짜</FieldLabel>
                  <TextInput
                    type="date"
                    value={endDate}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
                  />
                </div>
              </div>
            )}

            {calculationType === "age" && (
              <div className="space-y-2">
                <FieldLabel>생년월일</FieldLabel>
                <TextInput
                  type="date"
                  value={birthDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBirthDate(e.target.value)}
                />
              </div>
            )}

            <PillButton
              variant="primary"
              onClick={calculateDate}
              className="w-full"
              disabled={
                (calculationType === "dday" && !endDate) ||
                (calculationType === "difference" && (!startDate || !endDate)) ||
                (calculationType === "age" && !birthDate)
              }
            >
              계산하기
              <span className="ml-1">{">"}</span>
            </PillButton>
          </div>
        </Panel>

        <Panel title="Output">
          {!result ? (
            <div className="text-sm text-slate-500">값을 입력하고 “계산하기”를 누르면 결과가 표시됩니다.</div>
          ) : (
            <div className="space-y-4">
              {result.type === "dday" && (
                <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                  <div className="p-5">
                    <div className="text-center space-y-2">
                      <div className="text-3xl font-bold text-slate-900">
                        {result.isPast ? "D+" : "D-"}
                        {Math.abs(result.days)}
                      </div>
                      <div className="text-slate-500">
                        {result.targetDate} {result.isPast ? "로부터" : "까지"}
                      </div>
                      <div className="text-sm text-slate-700">
                        {result.isPast ? `${Math.abs(result.days)}일이 지났습니다` : `${result.days}일 남았습니다`}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {result.type === "difference" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "일", value: result.days },
                    { label: "주", value: result.weeks },
                    { label: "개월", value: result.months },
                    { label: "년", value: result.years },
                  ].map((it) => (
                    <div key={it.label} className="rounded-xl bg-white border border-slate-200 shadow-sm">
                      <div className="p-4 text-center">
                        <div className="text-2xl font-bold text-slate-900">{it.value}</div>
                        <div className="text-sm text-slate-500">{it.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {result.type === "age" && (
                <div className="space-y-4">
                  <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                    <div className="p-5">
                      <div className="text-center space-y-2">
                        <div className="text-3xl font-bold text-slate-900">만 {result.exactAge}세</div>
                        <div className="text-slate-500">생일: {result.birthDate}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { label: "총 일수", value: result.totalDays.toLocaleString() },
                      { label: "총 개월수", value: result.totalMonths.toLocaleString() },
                      { label: "다음 생일까지", value: String(result.nextBirthday.daysLeft) },
                    ].map((it) => (
                      <div key={it.label} className="rounded-xl bg-white border border-slate-200 shadow-sm">
                        <div className="p-4 text-center">
                          <div className="text-xl font-bold text-slate-900">{it.value}</div>
                          <div className="text-sm text-slate-500">{it.label}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 shadow-sm">
                    <div className="p-4">
                      <div className="text-center">
                        <div className="font-semibold text-slate-900">다음 생일</div>
                        <div className="text-slate-500">{result.nextBirthday.date}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </Panel>
      </div>
    </ToolShell>
  )
}
