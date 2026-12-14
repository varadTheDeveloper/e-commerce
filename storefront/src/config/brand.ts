/**
 * Brand settings in one place for Brother Men's Hub (brothermenshub.in).
 * Colours live in tailwind.config.js (`brand`, `accent`).
 *
 * Policy values (returns, free delivery) are shown on the site, so they must
 * match what the backend enforces. Set a value to null to hide it.
 */
export const BRAND = {
  name: "Brother Men's Hub",
  domain: "https://brothermenshub.in",
  instagramHandle: "@brother_mens_hub_02",
  instagramUrl: "https://www.instagram.com/brother_mens_hub_02/",
  whatsappNumber: "918010398886",
  /** Free delivery from this items total in rupees, or null if not offered.
   *  Must match SHOP.freeShippingFrom in backend/src/config/shop.ts (a test checks it). */
  freeDeliveryFrom: 999 as number | null,
  /** Delivery charge below freeDeliveryFrom (SHOP.shippingFee) */
  shippingFee: 79,
  /** Cash on delivery for orders up to this total (SHOP.codMaxOrder) */
  codMaxOrder: 5000,
  /** SHOP.returnWindowDays */
  returnDays: 7,
  /** Courier size-exchange fees (in INR) */
  exchangeFeeMaharashtra: 99,
  exchangeFeePanIndia: 120,
  cashOnDelivery: true,
  sourceCodeUrl: "https://github.com/varadTheDeveloper/e-commerce",
}
