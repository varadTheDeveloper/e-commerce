import { BANNERS, REEL_DROPS } from "@config/banners"
import { BRAND } from "@config/brand"
import { listCategoryTree, listProductsFor } from "@lib/data/catalog"
import { getDictionary } from "@lib/i18n"
import { toLocale } from "@lib/i18n/config"
import { imagesForColour, inCollection, productColours } from "@lib/util/catalog"
import CategoryTiles from "@modules/home/components/category-tiles"
import FestiveBand from "@modules/home/components/festive-band"
import Hero from "@modules/home/components/hero"
import ReelsStrip from "@modules/home/components/reels-strip"
import StoreBand from "@modules/home/components/store-band"
import TrustStrip from "@modules/home/components/trust-strip"
import ProductRail from "@modules/shop/product-rail"
import { HttpTypes } from "@medusajs/types"
import { Metadata } from "next"

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const t = getDictionary((await props.params).locale)
  return { title: { absolute: `${BRAND.name} | ${t.home.heroTitle}` }, description: t.footer.about }
}

const firstImage = (p?: HttpTypes.StoreProduct) => (p ? imagesForColour(p, productColours(p)[0])[0] : undefined)

export default async function Home(props: { params: Promise<{ locale: string }> }) {
  const locale = toLocale((await props.params).locale)
  const t = getDictionary(locale)
  const [products, categories] = await Promise.all([
    listProductsFor(locale).catch(() => []),
    listCategoryTree(locale).catch(() => []),
  ])

  const newArrivals = products.filter((p) => inCollection(p, "new-arrivals"))
  const festive = products.filter((p) => inCollection(p, "festive"))

  // Support both flat categories (Brother Men's Hub) and nested parent/child categories
  const parents = categories.filter((c) => !c.parent_category_id)
  const children = categories.filter((c) => !!c.parent_category_id)
  const tileCategories = children.length > 0 ? children : parents
  const parentById = new Map(parents.map((p) => [p.id, p.name]))
  const tiles = tileCategories.map((c) => ({
    handle: c.handle,
    name: c.name,
    group: c.parent_category_id ? parentById.get(c.parent_category_id) : undefined,
    image: firstImage(products.find((p) => p.categories?.some((pc) => pc.id === c.id))),
  }))

  return (
    <>
      <Hero t={t} streetwear={BANNERS.streetwear} shirts={BANNERS.shirts} />
      <TrustStrip t={t} />
      <CategoryTiles title={t.home.shopByCategory} tiles={tiles} />
      <ProductRail priority title={t.home.newArrivals} href="/collections/new-arrivals" products={newArrivals} locale={locale} t={t} />
      <ReelsStrip reels={REEL_DROPS} locale={locale} t={t} />
      <FestiveBand t={t} banner={BANNERS.festive} />
      <ProductRail title={t.home.festivePicks} href="/collections/festive" products={festive} locale={locale} t={t} />
      <StoreBand t={t} />
    </>
  )
}
