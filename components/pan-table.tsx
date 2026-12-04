"use client"

import { AlertTriangle } from "lucide-react"
import { Input } from "@/components/ui/input"

/** PAN keyed by the start year of the academic year a cohort joined, e.g. { "2026": 30 }. */
export type PanByIntake = Record<string, number>

type PanTableProps = {
  phase?: string
  sixthFormProvision?: string
  values?: PanByIntake
  isEditing?: boolean
  onChange?: (values: PanByIntake) => void
  today?: Date
}

/** Academic years start in September (month index 8). */
function academicYearStart(date: Date) {
  return date.getMonth() >= 8 ? date.getFullYear() : date.getFullYear() - 1
}

function formatYear(start: number) {
  return `${start}/${String((start + 1) % 100).padStart(2, "0")}`
}

const PRIMARY_GROUPS = ["Reception", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6"]
const SECONDARY_GROUPS = ["Year 7", "Year 8", "Year 9", "Year 10", "Year 11"]
const SIXTH_FORM_GROUPS = ["Year 12", "Year 13"]

/** Offset = how many Septembers ago the cohort joined (entry year group is 0). */
function yearGroupsFor(phase: string | undefined, sixthFormProvision: string | undefined) {
  const sixthForm = sixthFormProvision === "Yes" ? SIXTH_FORM_GROUPS : []
  if (phase === "Secondary") {
    return [...SECONDARY_GROUPS, ...sixthForm].map((label, offset) => ({ label, offset }))
  }
  if (phase === "All Through") {
    return [...PRIMARY_GROUPS, ...SECONDARY_GROUPS, ...sixthForm].map((label, offset) => ({ label, offset }))
  }
  return PRIMARY_GROUPS.map((label, offset) => ({ label, offset }))
}

export function PanTable({
  phase,
  sixthFormProvision,
  values = {},
  isEditing = false,
  onChange,
  today = new Date(),
}: PanTableProps) {
  const currentStart = academicYearStart(today)
  const columns = yearGroupsFor(phase, sixthFormProvision).map((g) => {
    const intake = currentStart - g.offset
    return { ...g, intake, value: values[String(intake)] }
  })
  const entered = columns.filter((c) => typeof c.value === "number")
  const total = entered.reduce((sum, c) => sum + (c.value ?? 0), 0)

  const setValue = (intake: number, raw: string) => {
    const next = { ...values }
    const n = Number.parseInt(raw, 10)
    if (raw.trim() === "" || Number.isNaN(n)) delete next[String(intake)]
    else next[String(intake)] = Math.max(0, n)
    onChange?.(next)
  }

  return (
    <section aria-labelledby="pan-heading" className="border-t border-slate-200 pt-6">
      <h3 id="pan-heading" className="mb-1 text-base font-semibold text-slate-900">
        Published Admission Number (PAN)
      </h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-600 text-pretty">
        Academic year {formatYear(currentStart)}. Each year group shows the PAN its pupils were admitted under, and
        moves up a year every September.
      </p>

      {!isEditing && entered.length === 0 && (
        <p className="mb-4 flex items-center gap-2 text-sm text-amber-700">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          No PAN has been entered for this school. Select Edit to add it.
        </p>
      )}

      <table className="relative w-full max-w-sm text-sm">
        <caption className="sr-only">Published Admission Number by year group</caption>
        <thead>
          <tr className="border-b border-slate-200">
            <th scope="col" className="pb-2 text-left text-xs font-normal text-slate-500">
              Year group
            </th>
            <th scope="col" className="pb-2 text-right text-xs font-normal text-slate-500">
              PAN
            </th>
          </tr>
        </thead>
        <tbody>
          {columns.map((c) => (
            <tr key={c.label} className="border-b border-slate-100">
              <th scope="row" className="py-2 text-left font-normal">
                <span className="text-slate-900">{c.label}</span>
                <span className="ml-2 text-xs text-slate-500">Joined {formatYear(c.intake)}</span>
              </th>
              <td className="py-2 text-right">
                {isEditing ? (
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={c.value ?? ""}
                    onChange={(e) => setValue(c.intake, e.target.value)}
                    aria-label={`PAN for ${c.label}, joined ${formatYear(c.intake)}`}
                    placeholder="—"
                    className="ml-auto h-9 w-24 text-right tabular-nums"
                  />
                ) : (
                  <span className={`tabular-nums ${c.value === undefined ? "text-slate-400" : "text-slate-900"}`}>
                    {c.value ?? "—"}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t border-slate-300">
            <th scope="row" className="pt-3 text-left font-semibold text-slate-900">
              Total
            </th>
            <td className="pt-3 text-right">
              <span className={`tabular-nums ${entered.length ? "font-semibold text-slate-900" : "text-slate-400"}`}>
                {entered.length ? total : "—"}
              </span>
            </td>
          </tr>
        </tfoot>
      </table>
    </section>
  )
}
