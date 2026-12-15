import type { Metadata } from "next"
import Link from "next/link"
import JsonLd from "@/components/JsonLd"

const URL = "https://zaftech.ca/ai-receptionist-clinics-gta"
const CALENDLY = "https://calendly.com/talha-jilal-zaftech/30min"

export const metadata: Metadata = {
  title: "AI Phone Receptionist for GTA Clinics",
  description:
    "Missed calls cost clinics patients. Zaftech builds AI front-desk agents for GTA clinics: answer calls, confirm and book visits. Free missed-call audit.",
  openGraph: {
    title: "AI Phone Receptionist for GTA Clinics | Zaftech",
    description: "AI front-desk agents for clinics in Toronto, Mississauga, Brampton, Vaughan and Markham. Book a free missed-call audit.",
    url: URL,
  },
  alternates: { canonical: URL },
}

const cities = ["Toronto", "Mississauga", "Brampton", "Vaughan", "Markham", "Oakville", "Richmond Hill", "Etobicoke"]

const jobs = [
  { title: "Answers every call", body: "Picks up during lunch, after hours and when your front desk is busy, then takes a clear message or books the visit." },
  { title: "Confirms and reschedules", body: "Calls patients about tomorrow's appointments, handles confirm, cancel and reschedule, and updates the schedule." },
  { title: "Sends the right things to staff", body: "Callback requests, refills and anything unclear go to your team with a short summary, so nothing is lost." },
  { title: "Knows its limits", body: "No medical advice. If a caller describes an emergency, it tells them to hang up and call 9-1-1." },
]

const steps = [
  ["Free missed-call audit", "A 30-minute call. We look at when calls go unanswered and what your front desk repeats all day."],
  ["Pilot on one task", "We start with one job, such as appointment confirmations, and connect it to your scheduling system."],
  ["Staff stay in control", "Your team reviews call summaries, and the agent hands off anything it should not handle."],
  ["Measure, then expand", "We review results together before adding more tasks."],
]

const faqs = [
  {
    q: "Does the AI give medical advice?",
    a: "No. It books, confirms and takes messages. If a caller describes an emergency it tells them to hang up and call 9-1-1, and anything clinical goes to your staff.",
  },
  {
    q: "Where does patient data go?",
    a: "We design for Ontario's PHIPA in mind and can deploy in Canadian cloud regions. Exactly where each part of the AI runs depends on the setup you choose, and we confirm it with you in writing before anything goes live. We do not claim a system is PHIPA compliant: that depends on your agreements, policies and your own privacy review.",
  },
  {
    q: "Which scheduling systems does it work with?",
    a: "Our demo connects to OSCAR-style records and a simulated TELUS CHR. Connecting to your system is scoped during the free audit, and we tell you plainly if an integration is not possible.",
  },
  {
    q: "What does it cost?",
    a: "It depends on call volume and the systems to connect. The free audit ends with a fixed, written quote for a pilot, so you know the cost before you commit.",
  },
  {
    q: "Can I see it first?",
    a: "Yes. We have a working demo that uses fake patient data only. We never use real patient information in demos.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "AI phone receptionist for clinics",
      serviceType: "AI front-desk automation",
      provider: { "@type": "Organization", name: "Zaftech", url: "https://zaftech.ca" },
      areaServed: cities.map((c) => ({ "@type": "City", name: c })),
      url: URL,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://zaftech.ca" },
        { "@type": "ListItem", position: 2, name: "AI phone receptionist for GTA clinics", item: URL },
      ],
    },
  ],
}

export default function ClinicsGtaPage() {
  return (
    <>
      <JsonLd data={schema as Record<string, unknown>} />

      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-slate-950/50"></div>
        <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 rounded-full mb-6 border border-blue-400/30">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-blue-300 tracking-widest">FOR GTA CLINICS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-blue-200 mb-6 leading-tight">
            An AI Phone Receptionist for GTA Clinics
          </h1>
          <p className="text-lg md:text-xl text-blue-200/80 leading-relaxed mb-8">
            Every missed call can be a patient who books somewhere else. Zaftech builds AI front-desk agents that answer calls,
            confirm and reschedule visits, and pass the rest to your staff, for clinics in Toronto, Mississauga, Brampton,
            Vaughan and Markham.
          </p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
            Book a free missed-call audit
          </a>
          <p className="mt-4 text-sm text-blue-300/60">30 minutes. No commitment. Demo uses fake patient data only.</p>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">What the agent does</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {jobs.map((j) => (
              <div key={j.title} className="card">
                <h3 className="text-xl font-heading font-semibold text-blue-200 mb-2">{j.title}</h3>
                <p className="text-blue-300/70 text-sm leading-relaxed">{j.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">How we start</h2>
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
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 text-center mb-10">Questions clinics ask</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="card">
                <h3 className="text-lg font-heading font-semibold text-blue-200 mb-2">{f.q}</h3>
                <p className="text-sm text-blue-300/70 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-transparent">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-blue-200 mb-4">See where your clinic loses calls</h2>
          <p className="text-blue-300/70 mb-8">
            Serving {cities.join(", ")} and the wider GTA. Prefer to email first? Write to info@zaftech.ca.
          </p>
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
            Book a free missed-call audit
          </a>
          <p className="mt-6 text-sm text-blue-300/60">
            More on how we work: <Link href="/ai-automation" className="text-blue-400 hover:text-blue-300">AI automation and ROI</Link>{" "}
            or <Link href="/services" className="text-blue-400 hover:text-blue-300">all services</Link>.
          </p>
        </div>
      </section>
    </>
  )
}
