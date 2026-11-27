import type { Metadata, Viewport } from "next"
import { Portfolio } from "@/components/portfolio"

// English version. The Polish one is app/pl/page.tsx; LanguageProvider picks the language from the path.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", pl: "/pl", "x-default": "/" },
  },
}

// browser chrome matches the portfolio paper (light) and its dark background
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2ebdf" },
    { media: "(prefers-color-scheme: dark)", color: "#181713" },
  ],
}

export default function Page() {
  return <Portfolio />
}
