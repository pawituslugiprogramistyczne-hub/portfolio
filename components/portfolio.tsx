"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  BarChart3,
  Database,
  Globe,
  Workflow,
  Download,
  FlaskConical,
  MapPin,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/contexts/language-context"
import { Logo } from "@/components/logo"
import { Wordmark } from "@/components/wordmark"
import { GitHubRepos } from "@/components/github-repos"
import { Reveal } from "@/components/reveal"
import { CopyEmailButton } from "@/components/copy-email-button"
import { DataPipeline } from "@/components/data-pipeline"
import { BrandFilm } from "@/components/brand-film"
import { profile, impactStats, skillGroups, projects, experience, education } from "@/lib/portfolio-data"

const hasExperience = experience.length > 0 || education.length > 0

const navItems = [
  { id: "about", key: "nav.about" },
  ...(hasExperience ? [{ id: "experience", key: "nav.experience" }] : []),
  { id: "skills", key: "nav.skills" },
  { id: "projects", key: "nav.projects" },
  { id: "contact", key: "nav.contact" },
]

// every section the nav highlight should react to (github-activity has no nav link of its own)
const sectionIds = [
  "top",
  "about",
  ...(hasExperience ? ["experience"] : []),
  "github-activity",
  "skills",
  "projects",
  "contact",
]

const aboutHighlights = [
  { key: "about.fullStack", icon: Globe },
  { key: "about.data", icon: Database },
  { key: "about.automation", icon: Workflow },
  { key: "about.dashboards", icon: BarChart3 },
]

/*
 * Palette: the beige tones and bottle green of .theme-sand (app/globals.css). Those tokens
 * switch values in dark mode on their own, so nothing here needs dark: variants.
 * Shape rule: buttons and chips are full pills, panels are rounded-3xl, media inside
 * panels is rounded-2xl; the hero portrait is the one arch.
 */
const container = "mx-auto w-full max-w-6xl px-5 sm:px-8"
const sectionPad = "py-20 md:py-28"
const h2Class = "font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl"
const bodyClass = "max-w-[62ch] text-lg leading-relaxed text-ink-soft"
const btnBase =
  "h-12 rounded-full px-7 text-base font-medium transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:ring-brand focus-visible:ring-offset-paper"
const btnPrimary = `${btnBase} bg-brand text-brand-foreground hover:bg-brand/90`
const btnSecondary = `${btnBase} border border-ink/25 bg-transparent text-ink hover:border-ink/50 hover:bg-ink/[0.04] hover:text-ink`
const iconBtn = "relative h-9 w-9 rounded-full px-0 text-ink-soft hover:bg-ink/[0.06] hover:text-ink"
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"

// arch top (a half circle at 4:5) over softly rounded bottom corners
const archRadius = { borderRadius: "50% 50% 1.5rem 1.5rem / 40% 40% 1.5rem 1.5rem" }

// skills tiles: one per group, mixed beige tones, mirrored widths so the two rows interlock.
// Clay is too deep for ink-soft, so its label uses ink.
const skillTiles = [
  { span: "lg:col-span-5", tone: "bg-forest text-forest-foreground", label: "text-forest-foreground/80" },
  { span: "lg:col-span-3", tone: "bg-sand text-ink", label: "text-ink-soft" },
  { span: "lg:col-span-4", tone: "bg-oat text-ink", label: "text-ink-soft" },
  { span: "lg:col-span-3", tone: "bg-oat text-ink", label: "text-ink-soft" },
  { span: "lg:col-span-4", tone: "bg-clay text-ink", label: "text-ink/80" },
  { span: "lg:col-span-5", tone: "bg-linen text-ink", label: "text-ink-soft" },
]

// frames behind the project screenshots alternate between two beige tones
const projectFrames = ["bg-sand", "bg-clay"]

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("top")

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return

    // a thin band across the middle of the viewport decides which section is "current"
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active
}

/** "2023-04" -> "Apr 2023" / "kwi 2023" */
function formatMonth(value: string, language: string) {
  const [year, month] = value.split("-").map(Number)
  return new Intl.DateTimeFormat(language === "pl" ? "pl-PL" : "en-US", { month: "short", year: "numeric" }).format(
    new Date(year, (month || 1) - 1),
  )
}

export function Portfolio() {
  const { t, language } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  const dateRange = (start: string, end?: string) =>
    `${formatMonth(start, language)} - ${end ? formatMonth(end, language) : t("experience.present")}`

  // "Software Engineer | Python | ..." reads as a slash list under the name's eyebrow slot
  const tagline = t("hero.tagline")
    .split("|")
    .map((part) => part.trim())
    .join(" / ")

  const navLinkClass = (id: string) =>
    `relative rounded-sm py-1 text-[15px] transition-colors ${focusRing} ${
      active === id ? "text-ink" : "text-ink-soft hover:text-ink"
    }`

  return (
    <div className="theme-sand min-h-[100dvh] bg-paper font-body text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-5 focus:py-2.5 focus:text-brand-foreground"
      >
        {t("nav.skip")}
      </a>

      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <nav className={`${container} flex h-16 items-center justify-between`} aria-label="Main">
          {/* accessible name comes from the Logo's sr-only "PawIT", matching the visible wordmark */}
          <a href="#top" className={`rounded-lg font-display ${focusRing}`}>
            <Logo />
          </a>

          <div className="flex items-center gap-1">
            <ul className="mr-4 hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? "true" : undefined}
                    className={navLinkClass(item.id)}
                  >
                    {t(item.key)}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brand transition-opacity duration-200 ${
                        active === item.id ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                download
                aria-label={t("cv.download")}
                className={`mr-2 hidden h-9 items-center gap-1.5 rounded-full border border-ink/20 px-3.5 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand md:inline-flex ${focusRing}`}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                CV
              </a>
            )}
            <ThemeToggle className={iconBtn} />
            <LanguageToggle
              className="h-9 gap-1.5 rounded-full px-3 text-ink-soft hover:bg-ink/[0.06] hover:text-ink"
              contentClassName="theme-sand border-line"
            />
            <Button
              variant="ghost"
              size="sm"
              className={`${iconBtn} md:hidden`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-[1.1rem] w-[1.1rem]" /> : <Menu className="h-[1.1rem] w-[1.1rem]" />}
              <span className="sr-only">{t("nav.menu")}</span>
            </Button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-line/70 md:hidden">
            <ul className={`${container} flex flex-col py-2`}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`block py-3 font-display text-xl ${active === item.id ? "text-brand" : "text-ink"}`}
                  >
                    {t(item.key)}
                  </a>
                </li>
              ))}
              {profile.cvUrl && (
                <li className="mt-2 border-t border-line pt-2">
                  <a href={profile.cvUrl} download className="flex items-center gap-2 py-3 text-lg text-brand">
                    <Download className="h-5 w-5" aria-hidden="true" />
                    {t("cv.download")}
                  </a>
                </li>
              )}
            </ul>
          </div>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="pb-14 pt-28 md:pb-20 md:pt-32">
          <div className={`${container} grid items-center gap-14 lg:grid-cols-12 lg:gap-10`}>
            <div className="lg:col-span-7">
              <div className="flex animate-fade-up flex-wrap items-center gap-x-4 gap-y-3 motion-reduce:animate-none">
                <p className="text-[15px] font-medium text-brand">{tagline}</p>
                {profile.openToWork && (
                  <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                    {t("hero.openToWork")}
                  </p>
                )}
              </div>
              <h1 className="mt-6 animate-fade-up font-display text-[clamp(3.25rem,9vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink [animation-delay:80ms] motion-reduce:animate-none">
                {t("hero.name")}
              </h1>
              <p className="mt-7 max-w-[46ch] animate-fade-up text-lg leading-relaxed text-ink-soft [animation-delay:160ms] motion-reduce:animate-none md:text-xl">
                {t("hero.description")}
              </p>
              <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] motion-reduce:animate-none sm:flex-row">
                <Button asChild size="lg" className={btnPrimary}>
                  <a href={`mailto:${profile.email}`}>
                    <Mail />
                    {t("hero.getInTouch")}
                  </a>
                </Button>
                {/* recruiters look for the CV first, so it takes the second slot once it exists */}
                {profile.cvUrl ? (
                  <Button asChild variant="outline" size="lg" className={btnSecondary}>
                    <a href={profile.cvUrl} download>
                      <Download />
                      {t("cv.download")}
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline" size="lg" className={btnSecondary}>
                    <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                      <Github />
                      {t("hero.viewWork")}
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="animate-fade-up [animation-delay:200ms] motion-reduce:animate-none lg:col-span-5">
              {profile.photo ? (
                // the green arch behind the photo is the page's one decorative accent
                <div className="relative mx-auto w-full max-w-[21rem] pb-4 pr-4 sm:pb-5 sm:pr-5 lg:ml-auto lg:mr-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 left-4 top-4 bg-forest sm:left-5 sm:top-5"
                    style={archRadius}
                  />
                  <div className="relative aspect-[4/5] overflow-hidden bg-oat" style={archRadius}>
                    <Image
                      src={profile.photo}
                      alt={profile.name}
                      fill
                      priority
                      sizes="(min-width: 1024px) 336px, 80vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ) : (
                // the brand is named in the nav, so the large wordmark here is decorative
                <div className="relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-3xl bg-oat">
                  <Wordmark className="relative font-display text-5xl sm:text-6xl xl:text-7xl" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Impact numbers: every figure comes from the CV */}
        <section aria-label={t("about.title")}>
          <div className={container}>
            <Reveal>
              <dl className="grid gap-8 rounded-3xl bg-forest px-7 py-9 text-forest-foreground md:grid-cols-[1.3fr_1fr_1fr] md:gap-0 md:px-4 md:py-12">
                {impactStats.map((stat, index) => (
                  // dt stays first for screen readers; order puts the number on top and keeps numbers aligned
                  <div
                    key={stat.valueKey}
                    className={`flex flex-col gap-3 md:px-8 lg:px-10 ${
                      index > 0 ? "border-t border-forest-foreground/20 pt-8 md:border-l md:border-t-0 md:pt-0" : ""
                    }`}
                  >
                    <dt className="order-2 max-w-[34ch] leading-relaxed text-forest-foreground/80">{t(stat.labelKey)}</dt>
                    <dd className="order-1 font-display text-5xl font-semibold tabular-nums tracking-[-0.04em] md:text-6xl">
                      {t(stat.valueKey)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section id="about" className={sectionPad}>
          <div className={`${container} grid gap-10 lg:grid-cols-12 lg:gap-x-10`}>
            <Reveal className="lg:col-span-4">
              <h2 className={h2Class}>{t("about.title")}</h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="font-display text-2xl font-medium leading-snug tracking-[-0.015em] text-ink md:text-[2rem] md:leading-[1.3]">
                  {t("about.paragraph1")}
                </p>
              </Reveal>
              <Reveal delay={100}>
                <p className={`mt-8 ${bodyClass}`}>{t("about.paragraph2")}</p>
              </Reveal>
              <Reveal delay={180}>
                <ul className="mt-10 flex flex-wrap gap-2.5">
                  {aboutHighlights.map(({ key, icon: Icon }) => (
                    <li key={key} className="inline-flex items-center gap-2.5 rounded-full bg-oat px-4 py-2.5 text-[15px] text-ink">
                      <Icon className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      {t(key)}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className="mt-12">
                <BrandFilm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Experience (hidden until lib/portfolio-data.ts has entries) */}
        {hasExperience && (
          <section id="experience" className={`${sectionPad} pt-0 md:pt-0`}>
            <div className={container}>
              <Reveal>
                <h2 className={h2Class}>{t("experience.title")}</h2>
              </Reveal>

              {experience.length > 0 && (
                <ol className="mt-12">
                  {experience.map((job, index) => (
                    <li key={`${job.company}-${job.start}`} className="border-t border-line">
                      <Reveal delay={index * 80} className="grid gap-5 py-10 md:grid-cols-12 md:gap-10">
                        <div className="md:col-span-4">
                          <p className="font-display text-2xl font-semibold tracking-tight text-brand">{job.company}</p>
                          <p className="mt-2 text-[15px] tabular-nums text-ink-soft">{dateRange(job.start, job.end)}</p>
                          {job.locationKey && <p className="text-[15px] text-ink-soft">{t(job.locationKey)}</p>}
                        </div>
                        <div className="md:col-span-8">
                          <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[1.75rem]">
                            {t(job.roleKey)}
                          </h3>
                          {job.highlightKeys.length > 0 && (
                            <ul className="mt-5 space-y-3 text-ink-soft">
                              {job.highlightKeys.map((key) => (
                                <li key={key} className="flex max-w-[65ch] gap-3 leading-relaxed">
                                  <span aria-hidden="true" className="mt-[0.75em] h-[2px] w-3 shrink-0 rounded-full bg-brand" />
                                  {t(key)}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              )}

              {education.length > 0 && (
                <Reveal className="grid gap-6 border-t border-line pt-10 md:grid-cols-12 md:gap-10">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink md:col-span-4">
                    {t("experience.education")}
                  </h3>
                  <ul className="divide-y divide-line rounded-3xl bg-linen px-6 md:col-span-8 md:px-8">
                    {education.map((entry) => (
                      <li
                        key={`${entry.schoolKey}-${entry.start}`}
                        className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
                      >
                        <div>
                          <p className="text-lg font-medium text-ink">{t(entry.schoolKey)}</p>
                          <p className="text-ink-soft">{t(entry.degreeKey)}</p>
                        </div>
                        <p className="text-[15px] tabular-nums text-ink-soft">{dateRange(entry.start, entry.end)}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </section>
        )}

        <GitHubRepos />

        {/* Skills: one tile per group */}
        <section id="skills" className={sectionPad}>
          <div className={container}>
            <Reveal>
              <h2 className={h2Class}>{t("skills.title")}</h2>
            </Reveal>
            <Reveal className="mt-12">
              <DataPipeline />
            </Reveal>
            <dl className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
              {skillGroups.map((group, index) => {
                const tile = skillTiles[index % skillTiles.length]
                return (
                  <Reveal
                    key={group.labelKey}
                    delay={(index % 3) * 90}
                    className={`flex min-h-[11rem] flex-col justify-between gap-8 rounded-3xl p-6 md:p-7 ${tile.span} ${tile.tone}`}
                  >
                    <dt className={`text-[15px] font-medium ${tile.label}`}>{t(group.labelKey)}</dt>
                    <dd className="flex flex-wrap gap-x-4 gap-y-1 font-display text-2xl font-medium tracking-[-0.02em] md:text-[1.7rem]">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </dd>
                  </Reveal>
                )
              })}
            </dl>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className={`${sectionPad} pt-0 md:pt-0`}>
          <div className={container}>
            <Reveal>
              <h2 className={h2Class}>{t("projects.title")}</h2>
            </Reveal>
            <div className="mt-12 space-y-20 md:space-y-28">
              {projects.map((project, index) => (
                <Reveal key={project.titleKey} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  {project.image && (
                    // the screenshot repeats the "Live demo" link, so it is hidden from keyboard and screen readers
                    <Link
                      href={project.live ?? project.github ?? "#"}
                      tabIndex={-1}
                      aria-hidden="true"
                      className={`group block rounded-3xl p-3 sm:p-5 lg:col-span-7 ${projectFrames[index % projectFrames.length]} ${
                        index % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_18px_40px_-24px_hsl(var(--ink)/0.45)]">
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 620px, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        />
                      </div>
                    </Link>
                  )}
                  <div className={project.image ? "lg:col-span-5" : "lg:col-span-12"}>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ink md:text-4xl">
                        {t(project.titleKey)}
                      </h3>
                      {project.demo && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-oat px-3 py-1 text-[13px] font-medium text-ink">
                          <FlaskConical className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                          {t("projects.demo")}
                        </span>
                      )}
                    </div>
                    <p className={`mt-4 ${bodyClass}`}>{t(project.descriptionKey)}</p>
                    {project.highlightKeys.length > 0 && (
                      <ul className="mt-6 space-y-2.5 text-ink">
                        {project.highlightKeys.map((key) => (
                          <li key={key} className="flex gap-3 leading-relaxed">
                            <span aria-hidden="true" className="mt-[0.75em] h-[2px] w-3 shrink-0 rounded-full bg-brand" />
                            {t(key)}
                          </li>
                        ))}
                      </ul>
                    )}
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <li key={tech} className="rounded-full border border-ink/15 px-3 py-1 text-[13px] text-ink-soft">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      {project.live && (
                        <Button asChild size="lg" className={btnPrimary}>
                          <Link href={project.live}>
                            {t("projects.live")}
                            <ArrowUpRight />
                          </Link>
                        </Button>
                      )}
                      {project.github && (
                        <Button asChild variant="outline" size="lg" className={btnSecondary}>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github />
                            {t("projects.code")}
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-16 md:pb-24">
          <div className={container}>
            <Reveal className="grid gap-12 rounded-3xl bg-sand px-7 py-12 md:px-12 md:py-16 lg:grid-cols-12 lg:gap-10 lg:px-16">
              <div className="lg:col-span-7">
                <h2 className="font-display text-5xl font-semibold leading-[1] tracking-[-0.04em] text-ink md:text-7xl">
                  {t("contact.title")}
                </h2>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">{t("contact.description")}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-ink-soft">
                  <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                  {t("meta.location")}
                </p>
              </div>
              <div className="flex flex-col justify-end lg:col-span-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className={`rounded-sm font-display text-[clamp(1.5rem,6vw,2.5rem)] font-semibold tracking-[-0.02em] text-brand underline decoration-brand/35 decoration-2 underline-offset-[10px] transition-colors [overflow-wrap:anywhere] hover:decoration-brand ${focusRing}`}
                  >
                    {profile.email}
                  </a>
                  <CopyEmailButton email={profile.email} />
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Button asChild variant="outline" size="lg" className={btnSecondary}>
                    <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin />
                      {t("contact.linkedin")}
                    </a>
                  </Button>
                  {profile.cvUrl && (
                    <Button asChild variant="outline" size="lg" className={btnSecondary}>
                      <a href={profile.cvUrl} download>
                        <Download />
                        {t("cv.download")}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className={`${container} flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between`}>
          <p className="text-sm text-ink-soft">
            {/* the static HTML carries the build year; the client corrects it after a new year */}
            <span suppressHydrationWarning>© {new Date().getFullYear()}</span> {t("footer.copyright")}{" "}
            <span className="font-medium text-ink">Next.js</span> {t("footer.and")}{" "}
            <span className="font-medium text-ink">Tailwind CSS</span>.
          </p>
          <div className="flex items-center gap-1">
            {[
              { href: profile.links.github, label: "GitHub", icon: Github, external: true },
              { href: profile.links.linkedin, label: "LinkedIn", icon: Linkedin, external: true },
              { href: `mailto:${profile.email}`, label: t("contact.emailLabel"), icon: Mail, external: false },
            ].map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink ${focusRing}`}
              >
                <Icon className="h-[1.15rem] w-[1.15rem]" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
