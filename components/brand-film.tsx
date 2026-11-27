"use client"

import { useEffect, useRef } from "react"
import { useLanguage } from "@/contexts/language-context"

/*
 * The PawIT brand film (made in ~/Desktop/pawit-film with Remotion; public/pawit-film.mp4, 14 s, 1080p).
 * It plays muted and looped only while on screen, so it never runs or downloads past its metadata out of view;
 * the controls let a visitor turn the sound on. With reduced motion it waits on its poster for a click.
 */
export function BrandFilm() {
  const { t } = useLanguage()
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // autoplay can still be refused (data saver, low power): the poster and controls stay usable
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-3xl bg-oat shadow-[0_18px_40px_-24px_hsl(var(--ink)/0.45)]">
        <video
          ref={ref}
          className="block aspect-video w-full"
          src="/pawit-film.mp4"
          poster="/pawit-film-poster.jpg"
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label={t("about.film.label")}
        />
      </div>
      <figcaption className="mt-3 text-[15px] text-ink-soft">{t("about.film.caption")}</figcaption>
    </figure>
  )
}
