import Image from "next/image"
import Link from "next/link"

import { Separator } from "@/components/ui/separator"
import { DEFAULT_LOCALE, localePath, type Locale } from "@/i18n/config"
import { getDictionary } from "@/i18n/dictionary"

const footerLinkClass =
  "transition-colors duration-150 hover:text-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"

const socialLinks = [
  {
    src: "/images/x-icon.webp",
    alt: "X",
    width: 38,
    height: 38,
    href: "https://x.com/Idolrun_",
  },
  {
    src: "/images/instagram-icon.webp",
    alt: "Instagram",
    width: 48,
    height: 48,
    href: "https://www.instagram.com/idolrun_entertainment/",
  },
  { src: "/images/facebook-icon.webp", alt: "Facebook", width: 48, height: 48 },
  {
    src: "/images/tictok-icon.webp",
    alt: "TikTok",
    width: 32,
    height: 36,
    href: "https://www.tiktok.com/@idolrun_official?_r=1&_t=ZS-9AUTj72ATav",
  },
] as const

export function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const { footer } = getDictionary(locale)
  const footerNotes = [
    { label: footer.privacy, path: "/privacy" },
    { label: footer.terms, path: "/terms" },
    { label: footer.legal, path: "/legal" },
    { label: footer.cookies, path: "/cookies" },
  ]
  const footerLinks = [
    { label: footer.about, path: "/about" },
    { label: footer.support, path: "/support" },
    { label: footer.contact, path: "/contact" },
  ]

  return (
    <footer className="relative z-10 mt-10 text-white">
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 pb-8 sm:px-5">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          {footerLinks.map(({ label, path }) => (
            <Link key={path} href={localePath(locale, path)} className={footerLinkClass}>
              {label}
            </Link>
          ))}
        </div>

        <Separator className="my-5 bg-white/40" />

        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/idolrun-logo.png"
              alt="Idolrun Entertainment"
              width={200}
              height={184}
              className="h-[4.5rem] w-auto shrink-0"
            />
            <div>
              <p className="text-xs leading-5 whitespace-pre-line">
                {footer.copyright}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {footerNotes.map(({ label, path }) => (
                  <Link
                    key={path}
                    href={localePath(locale, path)}
                    className={`${footerLinkClass} font-semibold`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const icon = (
                    <Image
                      src={social.src}
                      alt={social.alt}
                      width={social.width}
                      height={social.height}
                      className="h-5 w-auto"
                    />
                  )

                  return (
                    <li key={social.alt}>
                      {"href" in social ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.alt}
                        >
                          {icon}
                        </a>
                      ) : (
                        icon
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
