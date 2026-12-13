import type { Metadata } from "next"
import Image from "next/image"

import { ForgetCachedHomeRedirect } from "@/components/home/clear-cached-home-redirect"
import { GameCard } from "@/components/landing/game-card"
import { GameHero } from "@/components/landing/game-hero"
import { loadRecentNews, RecentNews } from "@/components/landing/recent-news"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionary"
import { buildAlternates, buildOpenGraph } from "@/lib/seo"

export async function HomePage({ locale }: { locale: Locale }) {
  const news = await loadRecentNews(locale)

  return (
    <div className="flex min-h-svh flex-col bg-black text-white">
      {locale === DEFAULT_LOCALE ? <ForgetCachedHomeRedirect /> : null}
      <SiteHeader locale={locale} path="/" />
      <main>
        <div className="px-3 sm:px-5">
          <GameHero locale={locale} />
        </div>
        <div className="relative bg-[#020611] px-3 pt-4 pb-10 sm:px-5">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 bottom-[12.5rem] [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
            aria-hidden
          >
            <Image
              src="/images/black-bg-image.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative mx-auto w-full max-w-7xl">
            <GameCard locale={locale} />
            <RecentNews state={news} locale={locale} />
          </div>
        </div>
      </main>
      <div className="flex-1 bg-[#020611]">
        <SiteFooter locale={locale} />
      </div>
    </div>
  )
}

export function homeMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale)

  return {
    title: meta.homeTitle,
    description: meta.homeDescription,
    alternates: buildAlternates({ path: "/", available: LOCALES, canonicalLocale: locale }),
    openGraph: buildOpenGraph({
      locale,
      path: "/",
      title: meta.homeTitle,
      description: meta.homeDescription,
      available: LOCALES,
    }),
  }
}
