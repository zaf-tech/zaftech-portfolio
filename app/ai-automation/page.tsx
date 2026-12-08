import type { Metadata } from "next"
import Link from "next/link"
import RoiExplorer from "@/components/RoiExplorer"

export const metadata: Metadata = {
  title: "AI Automation & ROI Discovery for Canadian Businesses",
  description:
    "Zaftech finds where AI will pay off in your business, then builds the automation. Try our interactive ROI explorer.",
  openGraph: {
    title: "AI Automation & ROI Discovery | Zaftech",
    description: "We don't just automate manual work. We find where AI will earn you the most, and build it.",
    url: "https://zaftech.ca/ai-automation",
  },
  alternates: { canonical: "https://zaftech.ca/ai-automation" },
}

const CALENDLY = "https://calendly.com/talha-jilal-zaftech/30min"

const roi = [
  { title: "Time saved", body: "Less repetitive manual work, so your team focuses on customers and decisions." },
  { title: "Costs reduced", body: "Fewer errors, less rework, and lower overhead on routine processes." },
  { title: "Revenue gained", body: "Faster lead follow-up and quicker replies mean fewer missed opportunities." },
  { title: "Better decisions", body: "Reports and insights on demand instead of manual spreadsheets." },
]

const steps = [
  ["Assess", "We map your workflows and spot bottlenecks, errors, and missed opportunities."],
  ["Prioritise by ROI", "We rank opportunities by expected impact and effort, and pick the best first project."],
  ["Pilot one process", "We build and integrate an AI agent with human approval for edge cases."],
  ["Measure", "We check the results against the baseline we set together."],
  ["Expand", "We extend to more processes and keep optimising over time."],
]

export default function AiAutomationPage() {
  return (
    <>
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-slate-950/50"></div>
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full mb-6 border border-blue-400/30">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-blue-300 tracking-widest">AI AUTOMATION · ROI DISCOVERY</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200 mb-6 leading-tight">
            AI Automation That Starts With Your ROI, Not Our Technology
          </h1>
          <p className="text-lg md:text-xl text-blue-200/80 leading-relaxed mb-8">
            We don&apos;t just automate your manual work. We find where AI will earn you the most, and build it.
            Most businesses know they should use AI but not where. Zaftech finds the processes costing you the most time,
            money, and missed revenue, then automates the ones worth it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#explorer" className="btn-primary inline-block">Try the ROI explorer</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg border border-blue-400/40 px-6 py-3 text-blue-200 hover:bg-blue-500/10 transition">
              Book a free assessment
            </a>
          </div>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">Two things we do</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-2xl font-heading font-semibold text-blue-200 mb-2">1. Find</h3>
              <p className="text-blue-300/70">We map your workflows and identify the bottlenecks, errors, delays, and missed opportunities that are holding back growth.</p>
            </div>
            <div className="card">
              <h3 className="text-2xl font-heading font-semibold text-blue-200 mb-2">2. Fix</h3>
              <p className="text-blue-300/70">We automate the best opportunities with AI agents, with your people approving anything uncertain.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">Where the ROI comes from</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roi.map((r) => (
              <div key={r.title} className="card">
                <h3 className="text-xl font-heading font-semibold text-blue-200 mb-2">{r.title}</h3>
                <p className="text-blue-300/70 text-sm leading-relaxed">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="explorer" className="section bg-transparent scroll-mt-24">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-3">Find your AI opportunity</h2>
          <p className="text-center text-blue-300/70 mb-10">A 60-second look at where automation could help your business.</p>
          <RoiExplorer />
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">How it works</h2>
          <ol className="space-y-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="card flex gap-4 items-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="text-lg font-heading font-semibold text-blue-200">{t}</h3>
                  <p className="text-sm text-blue-300/70">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 mb-4">Ready to see where AI pays off for you?</h2>
          <p className="text-blue-300/70 mb-8">Book a free AI assessment. We&apos;ll show you where your biggest opportunities are, with no commitment.</p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">Book a Free AI Assessment</a>
          <p className="mt-6 text-sm text-blue-300/60">
            Prefer to explore first? See our <Link href="/services" className="text-blue-400 hover:text-blue-300">services</Link> or{" "}
            <Link href="/contact" className="text-blue-400 hover:text-blue-300">contact us</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
