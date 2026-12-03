"use client"

import { AlertTriangle } from "lucide-react"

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
    <section aria-labelledby="pan-heading" className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="pan-heading" className="text-sm font-semibold text-slate-900">
          Published Admission Number (PAN)
        </h3>
        <span className="text-sm text-slate-500">Academic year {formatYear(currentStart)}</span>
      </div>
      <p className="text-sm leading-relaxed text-slate-500">
        Each year group shows the PAN its pupils were admitted under. The figures move up a year group every
        September.
      </p>

      {!isEditing && entered.length === 0 && (
        <div className="flex items-center gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2.5 text-sm text-amber-800">
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          No PAN has been entered for this school. Select Edit to add it.
        </div>
      )}

      <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <caption className="sr-only">Published Admission Number by year group</caption>
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th scope="col" className="px-4 py-2.5 text-left font-medium">
                Year group
              </th>
              <th scope="col" className="w-32 px-4 py-2.5 text-right font-medium">
                PAN
              </th>
            </tr>
          </thead>
          <tbody>
            {columns.map((c) => (
              <tr key={c.label} className="border-t border-slate-200">
                <th scope="row" className="px-4 py-2.5 text-left font-normal">
                  <span className="block font-medium text-slate-900">{c.label}</span>
                  <span className="block text-xs text-slate-500">Joined {formatYear(c.intake)}</span>
                </th>
                <td className="px-4 py-2.5 text-right">
                  {isEditing ? (
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={c.value ?? ""}
                      onChange={(e) => setValue(c.intake, e.target.value)}
                      aria-label={`PAN for ${c.label}, joined ${formatYear(c.intake)}`}
                      placeholder="—"
                      className="h-9 w-24 rounded-md border border-slate-200 bg-white px-2 text-right text-sm tabular-nums text-slate-900 focus:border-[#33295e] focus:outline-none focus:ring-2 focus:ring-[#33295e]/20"
                    />
                  ) : (
                    <span className={`tabular-nums ${c.value === undefined ? "text-slate-400" : "font-medium text-slate-900"}`}>
                      {c.value ?? "—"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-200 bg-slate-50">
              <th scope="row" className="px-4 py-3 text-left font-semibold text-slate-900">
                Total
              </th>
              <td className="px-4 py-3 text-right">
                <span className={`tabular-nums ${entered.length ? "font-semibold text-slate-900" : "text-slate-400"}`}>
                  {entered.length ? total : "—"}
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}
