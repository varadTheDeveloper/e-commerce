import { expect, test } from "@playwright/test"

// Uses the demo catalogue from `yarn seed` in backend/.

test.describe("languages", () => {
  test("sends visitors to their browser language, Marathi by default", async ({ browser }) => {
    const hindi = await browser.newContext({ locale: "hi-IN" })
    const page = await hindi.newPage()
    await page.goto("/")
    await expect(page).toHaveURL(/\/hi$/)
    await hindi.close()

    const other = await browser.newContext({ locale: "fr-FR" })
    const page2 = await other.newPage()
    await page2.goto("/store")
    await expect(page2).toHaveURL(/\/mr\/store$/)
    await expect(page2.locator("html")).toHaveAttribute("lang", "mr")
    await other.close()
  })

  test("shows product text in the chosen language", async ({ page }) => {
    await page.goto("/mr/products/festive-kurta-pajama-set")
    await expect(page.getByTestId("pdp-title")).toHaveText("कॉटन कुर्ता आणि पायजामा सेट")
    await page.goto("/hi/products/linen-boxy-shirt")
    await expect(page.getByTestId("pdp-title")).toHaveText("लिनन बॉक्सी फ़िट कैज़ुअल शर्ट")
    await page.goto("/en/products/linen-boxy-shirt")
    await expect(page.getByTestId("pdp-title")).toHaveText("Linen Boxy Fit Casual Shirt")
  })
})

test("listing: filter by size and sort by price", async ({ page, isMobile }) => {
  await page.goto("/en/store")
  const cards = page.getByTestId("product-card")
  const before = await cards.count()
  expect(before).toBeGreaterThan(1)

  // Waist sizes only exist on jeans
  if (isMobile) {
    await page.getByTestId("open-filters").click()
    await page.getByTestId("filter-size-30").filter({ visible: true }).click()
    await expect(page).toHaveURL(/size=30/)
    await page.getByTestId("apply-filters").click()
  } else {
    await page.getByTestId("filter-size-30").filter({ visible: true }).click()
    await expect(page).toHaveURL(/size=30/)
  }
  await expect(cards).toHaveCount(1)
  await expect(cards.first()).toContainText("Jeans")

  if (!isMobile) {
    await page.goto("/en/store?sort=price-asc")
    const amounts = (
      await page.getByTestId("product-card").getByTestId("product-price").evaluateAll((els) =>
        els.map((el) => Number(el.getAttribute("data-amount")))
      )
    )
    expect(amounts.length).toBeGreaterThan(1)
    expect([...amounts].sort((a, b) => a - b)).toEqual(amounts)
  }
})

test("product: pick colour and size, add to bag", async ({ page }) => {
  await page.goto("/en/products/down-shoulder-oversized-tee")
  await expect(page.getByTestId("product-price").first()).toHaveAttribute("data-amount", "290")

  // Adding without a size asks for one
  await page.getByTestId("add-product-button").click()
  await expect(page.getByText("Please select a size")).toBeVisible()

  // Black XL is sold out in the seed data
  await page.getByTestId("colour-black").click()
  await expect(page.getByTestId("size-XL")).toBeDisabled()

  // White M has only 3 left
  await page.getByTestId("colour-white").click()
  await page.getByTestId("size-M").click()
  await expect(page.getByTestId("low-stock")).toHaveText("Only 3 left")

  await page.getByTestId("size-L").click()
  await page.getByTestId("add-product-button").click()
  await expect(page.getByTestId("go-to-bag")).toBeVisible()
  await page.getByTestId("go-to-bag").click()
  await expect(page).toHaveURL(/\/en\/cart/)
})

test("product: size chart and pincode", async ({ page }) => {
  await page.goto("/en/products/wixxr-baggy-jeans")
  await page.getByTestId("size-chart-button").click()
  await expect(page.getByTestId("size-chart-table")).toContainText("Waist")
  await page.keyboard.press("Escape")

  await page.getByTestId("pincode-input").fill("12345")
  await page.getByRole("button", { name: "Check" }).click()
  await expect(page.getByTestId("pincode-result")).toContainText("valid 6-digit")
  // Answers come from the courier check (the fake Shiprocket in tests: 9… not served, 8… no COD)
  await page.getByTestId("pincode-input").fill("431001")
  await page.getByRole("button", { name: "Check" }).click()
  await expect(page.getByTestId("pincode-result")).toContainText("Delivery by")
  await expect(page.getByTestId("pincode-result")).toContainText("Cash on delivery available")
  await page.getByTestId("pincode-input").fill("800001")
  await page.getByRole("button", { name: "Check" }).click()
  await expect(page.getByTestId("pincode-result")).toContainText("not available here")
  await page.getByTestId("pincode-input").fill("900001")
  await page.getByRole("button", { name: "Check" }).click()
  await expect(page.getByTestId("pincode-result")).toContainText("do not deliver")
})

test("wishlist: save from a product card and see it on the wishlist page", async ({ page }) => {
  await page.goto("/en/categories/jeans")
  await page.getByTestId("product-card").first().getByTestId("wishlist-toggle").click()
  await page.goto("/en/wishlist")
  await expect(page.getByTestId("wishlist-items").getByTestId("product-card")).toHaveCount(1)
  await expect(page.getByTestId("wishlist-items")).toContainText("Jeans")
})

test("search finds English words on the Marathi site", async ({ page }) => {
  await page.goto("/mr/search?q=kurta")
  await expect(page.getByTestId("product-card").first()).toContainText("कुर्ता")
  await page.goto("/mr/search?q=jeens")
  await expect(page.getByTestId("product-card").filter({ hasText: "जीन्स" }).first()).toBeVisible()
})

test("mobile header fits cleanly and categories drawer opens full screen", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile layout check")
  await page.goto("/en")
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  expect(overflow).toBe(false)

  const logoBox = await page.getByTestId("nav-store-link").boundingBox()
  expect(logoBox).not.toBeNull()
  expect(logoBox!.height).toBeLessThan(32)

  await page.getByTestId("mobile-menu-button").click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  const navBox = await dialog.locator("nav").boundingBox()
  expect(navBox).not.toBeNull()
  expect(navBox!.height).toBeGreaterThan(400)
  await expect(dialog.getByRole("link", { name: "Baggy Jeans" })).toBeVisible()
})
