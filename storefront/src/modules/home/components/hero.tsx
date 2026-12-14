import { Banner } from "@config/banners"
import { Dictionary } from "@lib/i18n"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

/**
 * Brother Men's Hub editorial split hero:
 * Phones: full-bleed hero with headline and two quick-entry buttons.
 * Desktop: Streetwear & Denim + Linen & Casual Shirts side by side.
 */
export default function Hero({ t, streetwear, shirts }: { t: Dictionary; streetwear: Banner; shirts: Banner }) {
  return (
    <section className="relative" data-testid="hero">
      <div className="grid small:grid-cols-2">
        {[
          { banner: streetwear, label: t.home2.streetwear, cta: t.home2.shopStreetwear, href: "/categories/jeans" },
          { banner: shirts, label: t.home2.shirts, cta: t.home2.shopShirts, href: "/categories/shirts" },
        ].map(({ banner, label, cta, href }, i) => (
          <LocalizedClientLink
            key={href}
            href={href}
            className={`group relative block aspect-[4/5] overflow-hidden bg-surface small:aspect-auto small:h-[min(84vh,780px)] ${i === 1 ? "hidden small:block" : ""}`}
          >
            <Image
              src={banner.url}
              alt={banner.alt ?? ""}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 hidden flex-col items-center gap-4 p-10 text-center text-white small:flex">
              <span className="font-heading text-5xl">{label}</span>
              <span className="border-b border-white pb-1 text-sm tracking-wide">{cta}</span>
            </div>
          </LocalizedClientLink>
        ))}
      </div>

      {/* Phones: headline and quick buttons over the hero */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-6 pb-8 text-center text-white small:hidden">
        <h1 className="heading-xl">{t.home.heroTitle}</h1>
        <p className="max-w-xs text-sm text-white/90">{t.home.heroSubtitle}</p>
        <div className="pointer-events-auto mt-1 grid w-full max-w-sm grid-cols-2 gap-2">
          <LocalizedClientLink href="/collections/new-arrivals" className="inline-flex h-11 items-center justify-center bg-white px-2 text-[13px] font-medium text-ink">
            {t.home.heroCta}
          </LocalizedClientLink>
          <LocalizedClientLink href="/categories/combos" className="inline-flex h-11 items-center justify-center border border-white bg-black/35 px-2 text-[13px] font-medium text-white">
            {t.home2.shopShirts}
          </LocalizedClientLink>
        </div>
      </div>

      {/* Desktop headline under the split hero */}
      <div className="content-container hidden py-10 text-center small:block">
        <h1 className="heading-xl">{t.home.heroTitle}</h1>
        <p className="mt-3 text-muted">{t.home.heroSubtitle}</p>
      </div>
    </section>
  )
}
