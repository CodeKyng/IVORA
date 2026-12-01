"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

const SCENES = [
  { id: "home", label: "Home" },
  { id: "what", label: "What we do" },
  { id: "how", label: "How we do it" },
  { id: "flow", label: "Your journey" },
  { id: "products", label: "Automations" },
  { id: "outcomes", label: "Results" },
  { id: "order", label: "Get started" },
] as const

const WHAT = [
  ["Lead & CRM", "Capture, qualify, route, and follow up leads across forms, CRM, email, and chat — without manual triage."],
  ["Ops & admin", "Replace copy-paste, status chasing, and spreadsheet rebuilds with reliable scheduled and event-driven flows."],
  ["Support systems", "Auto-tag, triage, and draft replies so humans only handle judgment calls."],
  ["Billing & finance", "Invoice creation, payment reminders, reconciliation hooks, and finance tool sync."],
  ["Live reporting", "Operational views instead of weekly manual reports assembled from five different tools."],
  ["Custom integrations", "Connect the stack you already use — CRM, payments, support, sheets, and internal APIs."],
]

const HOW = [
  ["01", "Discover", "Map the exact process costing you time or revenue: tools, handoffs, and failure points."],
  ["02", "Design", "Define triggers, rules, edge cases, and ownership so the system is safe and maintainable."],
  ["03", "Build", "Implement, test, and document in your tools — not a black-box demo environment."],
  ["04", "Launch", "Go-live with monitoring, handoff notes, and a clear runbook for your team."],
  ["05", "Improve", "Refine from real runs until the system is stable and the ROI is visible."],
]

const FLOW = [
  ["01", "Choose", "Pick a packaged automation or request a custom build from the catalog."],
  ["02", "Pay", "Secure checkout. Scope and delivery window are confirmed up front."],
  ["03", "Onboard", "Share tool access, sample data, and process notes through a guided intake."],
  ["04", "Build", "IVORA configures, tests, and documents the automation in your environment."],
  ["05", "Deliver", "You receive a live system, runbook, and ownership handoff — ready for daily use."],
]

const PRODUCTS = [
  ["Lead Router", "Form or inbox → qualified lead in CRM with owner assignment and first follow-up.", "From $1,500"],
  ["Follow-up Engine", "Timed email/SMS sequences with stop rules when a human replies or a deal moves.", "From $1,200"],
  ["Invoice Nudger", "Auto-create and chase unpaid invoices with status sync back to finance tools.", "From $1,000"],
  ["Support Triage", "Tag, prioritize, and draft replies for common tickets before an agent steps in.", "From $1,800"],
  ["Ops Sync Hub", "Keep CRM, sheets, and internal tools aligned without nightly copy-paste.", "From $2,200"],
  ["Custom System", "Full process automation designed around your stack and edge cases.", "Scoped quote"],
]

export default function CinematicLanding() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [sent, setSent] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [product, setProduct] = useState("Lead Router")

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>(".iv-scene")
      sections.forEach((section, i) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActive(i),
          onEnterBack: () => setActive(i),
        })
        gsap.fromTo(
          section.querySelectorAll("[data-rise]"),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const go = (i: number) => {
    document.getElementById(SCENES[i].id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  const orderProduct = (name: string) => {
    setProduct(name)
    go(6)
  }

  return (
    <div ref={rootRef} className="iv-root">
      <div className="iv-glow" aria-hidden />
      <div className="iv-grid-bg" aria-hidden />

      <header className="iv-header">
        <button type="button" className="iv-brand" onClick={() => go(0)} aria-label="IVORA home">
          <span className="iv-mark" aria-hidden />
          <span>IVORA</span>
        </button>
        <nav className="iv-nav" aria-label="Sections">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={active === i ? "is-on" : ""}
              onClick={() => go(i)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="iv-header-actions">
          <button type="button" className="iv-btn p sm" onClick={() => go(6)}>
            Get started
          </button>
          <button
            type="button"
            className="iv-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="iv-menu" role="dialog" aria-label="Menu">
          {SCENES.map((s, i) => (
            <button key={s.id} type="button" onClick={() => go(i)}>
              {s.label}
            </button>
          ))}
          <button type="button" className="iv-btn p" onClick={() => go(6)} style={{ marginTop: "1.5rem" }}>
            Get started
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="iv-scene iv-hero" id="home">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            Custom business automation · Sold & delivered on platform
          </p>
          <h1 data-rise>
            We build & ship the automations
            <br />
            <span className="iv-accent">that run your operations.</span>
          </h1>
          <p className="iv-lead" data-rise>
            IVORA designs, builds, and hands over working systems — lead routing, follow-ups,
            billing ops, support triage, and tool integrations — so your team stops doing the
            same manual work every week.
          </p>
          <div className="iv-ctas" data-rise>
            <button type="button" className="iv-btn p" onClick={() => go(4)}>
              Browse automations
            </button>
            <button type="button" className="iv-btn g" onClick={() => go(3)}>
              See purchase → delivery
            </button>
          </div>
          <div className="iv-stats" data-rise>
            <div>
              <strong>What we sell</strong>
              <span>Ready packages + custom builds</span>
            </div>
            <div>
              <strong>How we deliver</strong>
              <span>Discover → build → handoff</span>
            </div>
            <div>
              <strong>Where it lives</strong>
              <span>In your tools, owned by you</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT */}
      <section className="iv-scene" id="what">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            What we do
          </p>
          <h2 data-rise>Automation systems that replace repetitive work</h2>
          <p className="iv-lead" data-rise>
            Not software licenses. Not advice-only. Working systems configured in your stack,
            documented, and ready for daily use.
          </p>
          <div className="iv-grid">
            {WHAT.map(([t, b]) => (
              <article key={t} className="iv-card" data-rise>
                <h3>{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="iv-scene" id="how">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            How we do it
          </p>
          <h2 data-rise>A fixed method so every automation ships clean</h2>
          <div className="iv-steps">
            {HOW.map(([n, t, b]) => (
              <div key={n} className="iv-step" data-rise>
                <span className="iv-step-n">{n}</span>
                <h3>{t}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOW */}
      <section className="iv-scene" id="flow">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            From purchase to live
          </p>
          <h2 data-rise>Your path from order to a working system</h2>
          <p className="iv-lead" data-rise>
            The platform is built to sell automations end-to-end — choose, pay, onboard, build,
            deliver.
          </p>
          <div className="iv-flow">
            {FLOW.map(([n, t, b]) => (
              <div key={n} className="iv-flow-item" data-rise>
                <div className="iv-flow-n">{n}</div>
                <h3>{t}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="iv-scene" id="products">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            Automation catalog
          </p>
          <h2 data-rise>Buy an automation. We build and deliver it.</h2>
          <div className="iv-products">
            {PRODUCTS.map(([name, desc, price]) => (
              <article key={name} className="iv-product" data-rise>
                <div className="iv-product-top">
                  <h3>{name}</h3>
                  <span className="iv-price">{price}</span>
                </div>
                <p>{desc}</p>
                <button type="button" className="iv-btn p" onClick={() => orderProduct(name)}>
                  Order this
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="iv-scene" id="outcomes">
        <div className="iv-inner">
          <p className="iv-eyebrow" data-rise>
            Results
          </p>
          <h2 data-rise>What a delivered automation is worth</h2>
          <div className="iv-metrics">
            {[
              ["10–20+", "hours / week", "Back from repetitive admin"],
              ["Minutes", "not hours", "Lead response & handoff"],
              ["Fewer", "manual errors", "Structured data flow"],
              ["Yours", "to own", "Runbooks + system in your tools"],
            ].map(([m, u, n]) => (
              <div key={u} className="iv-metric" data-rise>
                <b>{m}</b>
                <em>{u}</em>
                <p>{n}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER */}
      <section className="iv-scene" id="order">
        <div className="iv-inner iv-order-wrap">
          <div>
            <p className="iv-eyebrow" data-rise>
              Get started
            </p>
            <h2 data-rise>Order an automation or request a custom build</h2>
            <p className="iv-lead" data-rise>
              Tell us what you need. We confirm scope, timeline, and checkout so delivery can
              start.
            </p>
          </div>
          {!sent ? (
            <form
              className="iv-form"
              data-rise
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <label>
                Name
                <input name="name" required placeholder="Your name" />
              </label>
              <label>
                Work email
                <input name="email" type="email" required placeholder="you@company.com" />
              </label>
              <label>
                Company
                <input name="company" placeholder="Optional" />
              </label>
              <label>
                Automation
                <select
                  name="product"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                >
                  {PRODUCTS.map(([name]) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                What should this automation handle?
                <textarea
                  name="scope"
                  rows={3}
                  placeholder="e.g. website leads → CRM + first email within 5 minutes"
                />
              </label>
              <button type="submit" className="iv-btn p f">
                Request order
              </button>
            </form>
          ) : (
            <div className="iv-ok" data-rise>
              <h3>Request received</h3>
              <p>
                We will confirm scope, pricing, and next steps for <strong>{product}</strong>{" "}
                shortly.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer className="iv-foot">
        <div className="iv-inner iv-foot-inner">
          <strong>IVORA</strong>
          <p>© {new Date().getFullYear()} IVORA. Automations sold and delivered on platform.</p>
        </div>
      </footer>
    </div>
  )
}
