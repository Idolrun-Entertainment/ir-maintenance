import Image from "next/image"

import { DEFAULT_LOCALE, type Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionary"

export function GameCard({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const { home } = getDictionary(locale)

  return (
    <article className="mx-auto mt-4 w-full max-w-[26rem] sm:mx-0">
      <div className="bg-black">
        <Image
          src="/images/ninewake-logo.webp"
          alt="Ninewake"
          width={1600}
          height={804}
          sizes="26rem"
          className="block h-auto w-full"
        />
      </div>
      <div className="bg-[#0b2a58] px-8 py-7 text-center">
        <p className="mx-auto max-w-[16rem] text-[15px] leading-6 text-white">
          {home.tagline}
        </p>
      </div>
    </article>
  )
}
