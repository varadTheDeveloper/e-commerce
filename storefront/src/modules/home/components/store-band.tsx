import { BRAND } from "@config/brand"
import { SELLER } from "@config/seller"
import { Dictionary } from "@lib/i18n"

/**
 * Physical retail store & WhatsApp trust strip so Pan-India buyers see
 * Brother Men's Hub is backed by a real GST-registered retail store.
 */
export default function StoreBand({ t }: { t: Dictionary }) {
  const waHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${BRAND.name}, I need help with sizing / an order on brothermenshub.in`
  )}`

  return (
    <section className="content-container py-10 small:py-14" data-testid="store-band">
      <div className="flex flex-col justify-between gap-6 border border-line bg-white p-6 small:flex-row small:items-center small:p-10">
        <div className="max-w-xl">
          <p className="eyebrow text-brand-600">{SELLER.tradeName} · GSTIN {SELLER.gstin}</p>
          <h2 className="heading-lg mt-2">{t.home2.storeTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t.home2.storeSubtitle}</p>
          <p className="mt-3 text-sm font-medium text-ink">{SELLER.storeAddress}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary h-11 px-6 text-sm"
          >
            {t.home2.whatsappCta}
          </a>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline h-11 px-6 text-sm"
          >
            {t.home2.followInsta}
          </a>
        </div>
      </div>
    </section>
  )
}
