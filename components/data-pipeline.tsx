"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { Check } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

/*
 * "Raw data to a tool" loop for the skills section: CSV rows -> a Pandas sum -> a FastAPI
 * response -> a React bar chart. The numbers agree from stage to stage (A3 = 12 + 24 = 36).
 *
 * One clock drives everything: a requestAnimationFrame loop writes the loop time (--p, seconds)
 * and the end-of-loop fade (--out) onto the root, and each element derives its own progress in
 * CSS from its start (--s) and duration (--d); see the .pipe rules in app/globals.css. React never
 * re-renders while it plays. The clock runs only while the panel is on screen, and without
 * JavaScript or with reduced motion the panel shows its finished state.
 */

const LOOP = 10 // seconds
const FADE_FROM = 9.2 // the whole scene fades out over the last 0.7 s, then starts again
const STILL = 8 // the moment shown when nothing animates: every stage filled in

const rows = ["rack,shelf,ports", "A3,2,12", "A3,4,24", "B1,1,8", "C7,3,16"]
const code = ['df = pd.read_csv(f)', "ports = (df", '  .groupby("rack")', "  .ports.sum())"]
const json = ['{ "A3": 36,', '  "B1": 8,', '  "C7": 16 }']
const bars = [
  { label: "A3", value: 36 },
  { label: "B1", value: 8 },
  { label: "C7", value: 16 },
]
const maxValue = Math.max(...bars.map((bar) => bar.value))

/** start and duration in seconds, read by the .pipe CSS */
const at = (s: number, d: number) => ({ "--s": s, "--d": d }) as CSSProperties

function Stage({ name, file, children }: { name: string; file: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[12.5rem] flex-col rounded-2xl bg-linen p-4 lg:p-5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-display text-lg font-semibold tracking-tight text-ink">{name}</span>
        <span className="font-mono text-[11px] text-ink-soft">{file}</span>
      </div>
      <div className="mt-4 flex-1 font-mono text-[12px] leading-6 text-ink">{children}</div>
    </div>
  )
}

/** three dots carrying data to the next stage: down on phones, across from lg up */
function Connector({ start }: { start: number }) {
  return (
    <div className="relative h-9 [--hx:0] [--vy:1] lg:h-auto lg:[--hx:1] lg:[--vy:0]">
      <div className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-ink/15 lg:left-1 lg:right-1 lg:top-1/2 lg:h-px lg:w-auto lg:translate-x-0" />
      {[0, 1, 2].map((i) => (
        <div key={i} data-step="" className="pipe-mover absolute inset-0 lg:inset-x-1" style={at(start + i * 0.14, 0.7)}>
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand lg:left-0 lg:top-1/2" />
        </div>
      ))}
    </div>
  )
}

export function DataPipeline() {
  const { t } = useLanguage()
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let last = 0
    // start from the finished state the page already shows, so the first view never flashes empty;
    // loop time only advances while the panel is visible
    let time = STILL

    const tick = (now: number) => {
      // cap the step so a background tab does not jump the scene forward
      time = (time + Math.min(now - (last || now), 50) / 1000) % LOOP
      last = now
      el.style.setProperty("--p", time.toFixed(3))
      el.style.setProperty("--out", Math.min(1, Math.max(0, (LOOP - 0.1 - time) / (LOOP - 0.1 - FADE_FROM))).toFixed(3))
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame)
        if (entry.isIntersecting) {
          last = 0
          frame = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <figure className="m-0">
      <div
        ref={root}
        role="img"
        aria-label={t("skills.pipeline.label")}
        className="pipe grid rounded-3xl bg-oat p-3 sm:p-5 lg:grid-cols-[1fr_3rem_1fr_3rem_1fr_3rem_1fr]"
        style={{ "--p": STILL, "--out": 1 } as CSSProperties}
      >
        <div aria-hidden="true" className="contents">
          <Stage name="CSV" file="racks.csv">
            {rows.map((row, i) => (
              <div key={row} data-step="" className={`pipe-fade ${i === 0 ? "text-ink-soft" : ""}`} style={at(0.2 + i * 0.16, 0.35)}>
                {row}
              </div>
            ))}
          </Stage>

          <Connector start={1.2} />

          <Stage name="Python" file="transform.py">
            {code.map((line, i) => (
              <div key={line} data-step="" className="pipe-run relative whitespace-pre" style={at(2 + i * 0.35, 0.3)}>
                <span className="pipe-mark absolute -left-2.5 top-1.5 h-3 w-[2px] rounded-full bg-brand" />
                {line}
              </div>
            ))}
            <div data-step="" className="pipe-fade mt-1 flex items-center gap-1.5 text-brand" style={at(3.5, 0.3)}>
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>ok</span>
            </div>
          </Stage>

          <Connector start={3.75} />

          <Stage name="FastAPI" file="api.py">
            <div data-step="" className="pipe-fade" style={at(4.45, 0.3)}>
              <span className="font-semibold text-brand">GET</span> /ports
            </div>
            <div data-step="" className="pipe-fade text-ink-soft" style={at(4.85, 0.3)}>
              200 OK
            </div>
            {json.map((line, i) => (
              <div key={line} data-step="" className="pipe-fade whitespace-pre" style={at(5.05 + i * 0.12, 0.3)}>
                {line}
              </div>
            ))}
          </Stage>

          <Connector start={5.55} />

          <Stage name="React" file="Dashboard.tsx">
            <div className="flex h-full items-end justify-around gap-3 pb-1">
              {bars.map((bar, i) => (
                <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end">
                  <span data-step="" className="pipe-fade text-[11px] text-ink-soft" style={at(6.85 + i * 0.15, 0.3)}>
                    {bar.value}
                  </span>
                  <div
                    data-step=""
                    className="pipe-bar mt-1 w-full max-w-9 rounded-t-lg bg-brand"
                    style={{ ...at(6.25 + i * 0.15, 0.6), height: `${Math.round((bar.value / maxValue) * 72)}%` }}
                  />
                  <span className="mt-1.5 text-[11px] text-ink-soft">{bar.label}</span>
                </div>
              ))}
            </div>
          </Stage>
        </div>
      </div>
      <figcaption className="mt-4 text-[15px] text-ink-soft">{t("skills.pipeline.caption")}</figcaption>
    </figure>
  )
}
