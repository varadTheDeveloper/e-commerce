import { BRAND } from "@config/brand"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/** Text logo until the brand sends its own artwork. */
export default function Logo() {
  return (
    <LocalizedClientLink
      href="/"
      className="whitespace-nowrap font-heading text-[13px] font-medium uppercase leading-none tracking-[0.09em] text-ink small:text-[26px] small:tracking-[0.2em]"
      data-testid="nav-store-link"
    >
      {BRAND.name}
    </LocalizedClientLink>
  )
}
