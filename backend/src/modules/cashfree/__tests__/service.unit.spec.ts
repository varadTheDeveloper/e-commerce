import { createHmac } from "crypto"
import { PaymentActions, PaymentSessionStatus } from "@medusajs/framework/utils"
import CashfreeProviderService from "../service"

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { startFakeCashfree, APP_ID, SECRET_KEY } = require("../../../../integration-tests/fake-cashfree")

describe("CashfreeProviderService", () => {
  let fake: { url: string; state: any; close: () => Promise<void> }
  let service: CashfreeProviderService

  beforeAll(async () => {
    fake = await startFakeCashfree()
    service = new CashfreeProviderService(
      { logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() } as any },
      { appId: APP_ID, secretKey: SECRET_KEY, env: "sandbox", apiBaseUrl: fake.url }
    )
  })

  afterAll(async () => {
    await fake.close()
  })

  it("creates an order, keeps unpaid orders pending, authorizes paid orders, and refunds them", async () => {
    const init = await service.initiatePayment({
      amount: 590,
      currency_code: "inr",
      data: { session_id: "payses_test_1", customer_phone: "8010398886", customer_email: "jmventures.pvt@gmail.com" },
    })
    expect(init.status).toBe(PaymentSessionStatus.PENDING)
    expect(init.data?.payment_session_id).toBeTruthy()
    const orderId = String(init.data?.cashfree_order_id)

    // Before payment: stays pending
    const unpaid = await service.authorizePayment({ data: init.data })
    expect(unpaid.status).toBe(PaymentSessionStatus.PENDING)

    // Customer pays via Cashfree
    fake.state.pay(orderId, 590)
    const paid = await service.authorizePayment({ data: init.data })
    expect(paid.status).toBe(PaymentSessionStatus.CAPTURED)
    expect(paid.data?.cf_payment_id).toBeTruthy()

    // Refund works
    await service.refundPayment({ data: paid.data, amount: 590 })
    expect(fake.state.refunds.some((r: any) => r.order_id === orderId && r.refund_amount === 590)).toBe(true)
  })

  it("verifies Cashfree HMAC-SHA256 webhooks and rejects tampered payloads", async () => {
    const init = await service.initiatePayment({
      amount: 1199,
      currency_code: "inr",
      data: { session_id: "payses_webhook_1" },
    })
    const orderId = String(init.data?.cashfree_order_id)
    const payloadObj = {
      type: "PAYMENT_SUCCESS_WEBHOOK",
      data: { order: { order_id: orderId }, payment: { payment_status: "SUCCESS" } },
    }
    const raw = JSON.stringify(payloadObj)
    const ts = String(Date.now())
    const sig = createHmac("sha256", SECRET_KEY).update(`${ts}${raw}`).digest("base64")

    const ok = await service.getWebhookActionAndData({
      data: payloadObj,
      rawData: raw,
      headers: { "x-webhook-signature": sig, "x-webhook-timestamp": ts },
    })
    expect(ok.action).toBe(PaymentActions.AUTHORIZED)
    expect(ok.data?.session_id).toBe("payses_webhook_1")

    const bad = await service.getWebhookActionAndData({
      data: payloadObj,
      rawData: raw,
      headers: { "x-webhook-signature": "invalid-signature", "x-webhook-timestamp": ts },
    })
    expect(bad.action).toBe(PaymentActions.NOT_SUPPORTED)
  })
})
