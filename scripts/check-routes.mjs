// Usage: node scripts/check-routes.mjs http://localhost:3000
// Crawls every URL in /sitemap.xml and fails on non-200 or error pages.
const base = process.argv[2] || "http://localhost:3000"
const must = ["/ai-automation", "/ai-receptionist-clinics-gta"]
const sm = await (await fetch(base + "/sitemap.xml")).text()
const urls = [...new Set([...sm.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/"))]
for (const m of must) if (!urls.includes(m)) urls.push(m)
urls.push("/robots.txt")
let bad = 0
for (const u of urls) {
  const r = await fetch(base + u)
  const t = await r.text()
  const err = r.status !== 200 || t.includes("Application error")
  if (err) { bad++; console.log("FAIL", r.status, u) }
}
// page-specific content checks
const p = await (await fetch(base + "/ai-automation")).text()
for (const needle of ["ROI Not Our Technology", "Find your AI opportunity", "Which of these slow your team down?", "Book a Free AI Assessment"])
  if (!p.replace(/&#x27;|&amp;/g, "").includes(needle.replace("ROI Not", "ROI, Not")) && !p.includes(needle) && !p.includes(needle.replace("ROI Not", "ROI, Not"))) { bad++; console.log("MISSING text:", needle) }
console.log(`checked ${urls.length} routes, ${bad} problem(s)`)
process.exit(bad ? 1 : 0)
