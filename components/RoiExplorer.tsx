"use client"

import { useMemo, useState } from "react"

const CALENDLY = "https://calendly.com/talha-jilal-zaftech/30min"

const TASKS = [
  { id: "email", label: "Answering repetitive emails & enquiries", hours: 5, ai: "Customer-service agent drafts and sends replies, escalating tricky cases to your team." },
  { id: "data", label: "Manual data entry between systems", hours: 6, ai: "Agents copy, validate, and sync data across your tools automatically." },
  { id: "docs", label: "Processing invoices, forms, or contracts", hours: 7, ai: "Document intelligence extracts and checks fields, with an audit trail." },
  { id: "leads", label: "Following up with new leads", hours: 4, ai: "Lead agent qualifies enquiries and follows up the same minute they arrive." },
  { id: "schedule", label: "Scheduling, reminders & rescheduling", hours: 3, ai: "Scheduling agent books, confirms, and reschedules without back-and-forth." },
  { id: "reports", label: "Building weekly/monthly reports by hand", hours: 4, ai: "Reporting agent pulls your data and produces the report on demand." },
  { id: "approvals", label: "Chasing approvals and sign-offs", hours: 3, ai: "Workflow agent routes requests, reminds approvers, and logs decisions." },
  { id: "support", label: "Answering the same customer questions", hours: 5, ai: "Knowledge-base assistant answers 24/7 and hands off to a person when needed." },
]

const fmt = (n: number) => n.toLocaleString("en-CA", { maximumFractionDigits: 0 })

export default function RoiExplorer() {
  const [selected, setSelected] = useState<string[]>([])
  const [staff, setStaff] = useState(5)
  const [rate, setRate] = useState(35)
  const [share, setShare] = useState(50)

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const picked = TASKS.filter((t) => selected.includes(t.id))

  const { weeklyHours, annual } = useMemo(() => {
    const base = picked.reduce((sum, t) => sum + t.hours, 0)
    const scaled = base * Math.max(1, staff / 5) * (share / 100)
    return { weeklyHours: scaled, annual: scaled * rate * 48 }
  }, [picked, staff, rate, share])

  return (
    <div className="space-y-12">
      {/* Step 1 */}
      <div className="card">
        <p className="text-xs font-semibold tracking-widest text-blue-400 mb-2">STEP 1</p>
        <h3 className="text-2xl font-heading font-semibold text-blue-200 mb-1">
          Which of these slow your team down?
        </h3>
        <p className="text-blue-300/70 text-sm mb-6">Tap everything that sounds familiar.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {TASKS.map((t) => {
            const on = selected.includes(t.id)
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggle(t.id)}
                aria-pressed={on}
                className={`text-left rounded-xl border px-4 py-3 text-sm transition-all duration-300 ${
                  on
                    ? "border-blue-400 bg-blue-500/20 text-blue-100 shadow-lg shadow-blue-500/20"
                    : "border-blue-500/20 bg-slate-800/50 text-blue-300/80 hover:border-blue-400/50"
                }`}
              >
                <span className="mr-2">{on ? "✓" : "○"}</span>
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Step 2 */}
      <div className="card">
        <p className="text-xs font-semibold tracking-widest text-blue-400 mb-2">STEP 2</p>
        <h3 className="text-2xl font-heading font-semibold text-blue-200 mb-6">Tell us about your team</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <label className="block text-sm text-blue-300/80">
            Team members doing this work: <b className="text-blue-200">{staff}</b>
            <input type="range" min={1} max={50} value={staff} onChange={(e) => setStaff(+e.target.value)} className="w-full mt-3 accent-blue-400" />
          </label>
          <label className="block text-sm text-blue-300/80">
            Average cost per hour (CAD): <b className="text-blue-200">${rate}</b>
            <input type="range" min={15} max={150} step={5} value={rate} onChange={(e) => setRate(+e.target.value)} className="w-full mt-3 accent-blue-400" />
          </label>
          <label className="block text-sm text-blue-300/80">
            Share we could realistically automate: <b className="text-blue-200">{share}%</b>
            <input type="range" min={10} max={90} step={5} value={share} onChange={(e) => setShare(+e.target.value)} className="w-full mt-3 accent-blue-400" />
          </label>
        </div>
      </div>

      {/* Result */}
      <div className="card border-blue-400/40" aria-live="polite">
        <p className="text-xs font-semibold tracking-widest text-blue-400 mb-2">YOUR OPPORTUNITY (ROUGH ESTIMATE)</p>
        {picked.length === 0 ? (
          <p className="text-blue-300/70">Pick at least one task above to see where AI could help.</p>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="rounded-xl bg-blue-500/10 border border-blue-400/30 p-5">
                <p className="text-4xl font-heading font-bold text-blue-200">{fmt(weeklyHours)} hrs</p>
                <p className="text-sm text-blue-300/70 mt-1">could be freed up per week</p>
              </div>
              <div className="rounded-xl bg-blue-500/10 border border-blue-400/30 p-5">
                <p className="text-4xl font-heading font-bold text-blue-200">${fmt(annual)}</p>
                <p className="text-sm text-blue-300/70 mt-1">in time value per year (48 working weeks)</p>
              </div>
            </div>
            <h4 className="text-lg font-heading font-semibold text-blue-200 mb-3">How Zaftech would approach it</h4>
            <ul className="space-y-3 mb-6">
              {picked.map((t) => (
                <li key={t.id} className="text-sm text-blue-300/80">
                  <span className="font-semibold text-blue-200">{t.label}:</span> {t.ai}
                </li>
              ))}
            </ul>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
              Book a free AI assessment to find your real numbers
            </a>
          </>
        )}
        <p className="text-xs text-blue-300/50 mt-6">
          Illustrative estimate based on typical time spent and the inputs you chose. It is not a guarantee or a quote;
          your actual results depend on your processes. The free assessment measures them properly.
        </p>
      </div>
    </div>
  )
}
