"use client"
import { useEffect, useState } from "react"
import { ArrowUpRight, GitFork, Star } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Reveal } from "@/components/reveal"
import { useLanguage } from "@/contexts/language-context"
import { profile } from "@/lib/portfolio-data"

interface Repo {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
}

interface Commit {
  sha: string
  message: string
}

export function GitHubRepos() {
  const { t } = useLanguage()
  const [repos, setRepos] = useState<Repo[]>([])
  const [lastCommit, setLastCommit] = useState<Commit | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const GITHUB_USER = profile.githubUser
  const CONTRIBUTION_CHART_COLOR = "2e5b45" // bottle green, matches the portfolio accent

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      setError(null)
      try {
        const [reposResponse, eventsResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=3`),
          fetch(`https://api.github.com/users/${GITHUB_USER}/events/public`),
        ])

        // Ulepszona obsługa błędów API
        if (!reposResponse.ok || !eventsResponse.ok) {
          const repoError = !reposResponse.ok ? await reposResponse.json() : null
          const eventError = !eventsResponse.ok ? await eventsResponse.json() : null
          const errorMessage =
            (repoError && repoError.message) ||
            (eventError && eventError.message) ||
            "Failed to fetch GitHub data."
          throw new Error(errorMessage)
        }

        const reposData: Repo[] = await reposResponse.json()
        setRepos(reposData)

        const eventsData = await eventsResponse.json()
        const pushEvent = eventsData.find((event: any) => event.type === "PushEvent")
        if (pushEvent && pushEvent.payload && pushEvent.payload.commits && pushEvent.payload.commits.length > 0) {
          const latestCommit = pushEvent.payload.commits[0]
          setLastCommit({
            sha: latestCommit.sha,
            message: latestCommit.message,
          })
        }
      } catch (error: any) {
        console.error("Error fetching GitHub data:", error)
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // portfolio palette (.theme-sand): this section sits on an oat band, the list on a linen panel
  const panel = "divide-y divide-line rounded-3xl bg-linen px-2 sm:px-3"

  // skeleton rows keep the exact shape of the loaded rows so nothing jumps
  const renderLoadingState = () => (
    <ul className={panel} aria-hidden="true">
      {[...Array(3)].map((_, i) => (
        <li key={i} className="grid gap-3 px-4 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
          <div>
            <Skeleton className="h-6 w-48 bg-oat" />
            <Skeleton className="mt-3 h-4 w-full max-w-md bg-oat" />
          </div>
          <Skeleton className="h-5 w-40 bg-oat" />
        </li>
      ))}
    </ul>
  )

  const renderContent = () => {
    if (error) {
      return (
        <p role="alert" className="rounded-3xl bg-linen px-6 py-6 text-ink-soft">
          {t("github.error")}: {error}
        </p>
      )
    }
    if (repos.length === 0) {
      return <p className="rounded-3xl bg-linen px-6 py-6 text-ink-soft">{t("github.empty")}</p>
    }

    return (
      <ul className={panel}>
        {repos.map((repo) => (
          <li key={repo.id} className="py-1.5">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-3 rounded-2xl px-4 py-5 transition-colors hover:bg-oat/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
            >
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-ink">
                  <span className="truncate">{repo.name}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 -translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                </h3>
                {repo.description && <p className="mt-1.5 max-w-[65ch] text-ink-soft">{repo.description}</p>}
              </div>
              <div className="flex items-center gap-5 text-[15px] tabular-nums text-ink-soft">
                {repo.language && <span className="font-medium text-ink">{repo.language}</span>}
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4" aria-hidden="true" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GitFork className="h-4 w-4" aria-hidden="true" />
                  {repo.forks_count}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section id="github-activity" className="bg-oat py-20 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
            {t("github.title")}
          </h2>
          {lastCommit && !loading && !error && (
            <p className="mt-5 text-[15px] text-ink-soft">
              {t("github.lastCommit")}:{" "}
              <span className="line-clamp-2 text-ink [overflow-wrap:anywhere]">{lastCommit.message}</span>
            </p>
          )}
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          {loading ? renderLoadingState() : renderContent()}
        </Reveal>

        {profile.showContributionGraph && (
          <Reveal className="lg:col-span-12">
            <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{t("github.graph")}</h3>
            {/* ghchart returns a light SVG; invert + hue-rotate keeps the cells readable on dark */}
            <div className="mt-6 overflow-x-auto rounded-3xl bg-linen p-4 md:p-6">
              {/* min width keeps the cells legible on phones; the panel scrolls sideways instead */}
              <img
                src={`https://ghchart.rshah.org/${CONTRIBUTION_CHART_COLOR}/${GITHUB_USER}`}
                alt={t("github.graphAlt")}
                loading="lazy"
                className="h-auto w-full min-w-[640px] dark:hue-rotate-180 dark:invert"
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
