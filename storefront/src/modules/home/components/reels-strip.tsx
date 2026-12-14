import { BRAND } from "@config/brand"
import { ReelDrop } from "@config/banners"
import { Dictionary } from "@lib/i18n"
import { Locale } from "@lib/i18n/config"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Image from "next/image"

/**
 * Horizontal swipeable strip linking @brother_mens_hub_02 Instagram Reels
 * directly to the matching product pages on brothermenshub.in.
 */
export default function ReelsStrip({
  reels,
  locale,
  t,
}: {
  reels: ReelDrop[]
  locale: Locale
  t: Dictionary
}) {
  return (
    <section className="content-container py-10 small:py-14" data-testid="reels-strip">
      <div className="mb-6 flex flex-col gap-2 small:flex-row small:items-end small:justify-between">
        <div>
          <p className="eyebrow text-brand-600">{BRAND.instagramHandle}</p>
          <h2 className="heading-lg mt-1">{t.home2.reelsTitle}</h2>
          <p className="mt-1 text-sm text-muted">{t.home2.reelsSubtitle}</p>
        </div>
        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium underline underline-offset-4 hover:text-brand-600"
        >
          {t.home2.followInsta}
        </a>
      </div>

      <ul className="no-scrollbar -mx-4 flex scroll-px-4 snap-x gap-3 overflow-x-auto px-4 small:mx-0 small:gap-4 small:px-0">
        {reels.map((reel) => (
          <li key={reel.id} className="w-[54%] shrink-0 snap-start border border-line bg-white small:w-[calc(16.666%-14px)]">
            <div className="relative aspect-[9/14] overflow-hidden bg-surface">
              <Image
                src={reel.image}
                alt={reel.title[locale]}
                fill
                sizes="(max-width: 1024px) 55vw, 18vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              <a
                href={reel.reelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-2 top-2 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-black"
              >
                ▶ {t.home2.watchReel}
              </a>
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <p className="line-clamp-1 text-sm font-medium">{reel.title[locale]}</p>
                <p className="text-xs font-semibold text-white/90">{reel.priceLabel}</p>
              </div>
            </div>
            <LocalizedClientLink
              href={`/products/${reel.productHandle}`}
              className="flex h-10 items-center justify-center bg-ink text-xs font-medium uppercase tracking-wider text-white hover:bg-brand-600"
            >
              {t.home2.shopNow}
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
