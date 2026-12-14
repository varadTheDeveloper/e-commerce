import { createHmac, randomBytes, timingSafeEqual } from "crypto"
import {
  AuthorizePaymentInput,
  AuthorizePaymentOutput,
  CancelPaymentInput,
  CancelPaymentOutput,
  CapturePaymentInput,
  CapturePaymentOutput,
  DeletePaymentInput,
  DeletePaymentOutput,
  GetPaymentStatusInput,
  GetPaymentStatusOutput,
  InitiatePaymentInput,
  InitiatePaymentOutput,
  Logger,
  ProviderWebhookPayload,
  RefundPaymentInput,
  RefundPaymentOutput,
  RetrievePaymentInput,
  RetrievePaymentOutput,
  UpdatePaymentInput,
  UpdatePaymentOutput,
  WebhookActionResult,
} from "@medusajs/framework/types"
import { AbstractPaymentProvider, BigNumber, MedusaError, PaymentActions, PaymentSessionStatus } from "@medusajs/framework/utils"
import { SELLER } from "../../config/seller"
import { CashfreeClient, CashfreePayment } from "./client"

export type CashfreeOptions = {
  appId?: string
  secretKey?: string
  /** "sandbox" or "production" (defaults to sandbox outside production) */
  env?: "sandbox" | "production"
  /** Storefront base URL for optional return_url */
  storefrontUrl?: string
  /** Tests only: local fake Cashfree API */
  apiBaseUrl?: string
}

/** Stored inside the Medusa payment session. Set server-side only. */
export type CashfreeSessionData = {
  cashfree_order_id: string
  payment_session_id: string
  /** Amount in paise for exact integer comparison */
  amount: number
  /** Amount in INR rupees */
  amount_rupees: number
  currency: "INR"
  mode: "sandbox" | "production"
  session_id: string
  cf_payment_id?: string
}

export const toPaise = (amount: unknown) => Math.round(new BigNumber(amount as any).numeric * 100)
export const toRupees = (paise: number) => Math.round(paise) / 100

function sanitizePhone(raw: unknown): string {
  const digits = String(raw ?? "").replace(/\D/g, "")
  if (digits.length >= 10) return digits.slice(-10)
  return SELLER.warehouse.phone
}

function sanitizeEmail(raw: unknown): string {
  const s = String(raw ?? "").trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : SELLER.email
}

/**
 * Online payments (UPI, cards, net banking, wallets) with Cashfree Payments v3.
 *
 * 1. initiatePayment creates a Cashfree order and returns payment_session_id.
 * 2. The storefront opens Cashfree JS SDK v3 modal with that payment_session_id.
 * 3. When the cart completes (from the browser or the PAYMENT_SUCCESS_WEBHOOK),
 *    authorizePayment queries Cashfree's server API directly to verify a SUCCESS
 *    payment for the exact order_id and INR amount. Nothing from the browser is trusted.
 */
class CashfreeProviderService extends AbstractPaymentProvider<CashfreeOptions> {
  static identifier = "cashfree"

  protected logger_: Logger
  protected options_: CashfreeOptions
  protected mode_: "sandbox" | "production"
  protected client_: CashfreeClient | null

  constructor(container: { logger: Logger }, options: CashfreeOptions) {
    // @ts-ignore same pattern as Medusa's built-in payment providers
    super(...arguments)
    this.logger_ = container.logger
    this.options_ = options
    this.mode_ = options.env === "production" ? "production" : "sandbox"
    this.client_ =
      options.appId && options.secretKey
        ? new CashfreeClient(options.appId, options.secretKey, this.mode_, options.apiBaseUrl || undefined)
        : null
  }

  protected client(): CashfreeClient {
    if (!this.client_) {
      throw new MedusaError(MedusaError.Types.UNEXPECTED_STATE, "Online payment is not set up (CASHFREE_APP_ID / CASHFREE_SECRET_KEY)")
    }
    return this.client_
  }

  private async newOrder(amount: unknown, currency: string, data?: Record<string, unknown>): Promise<CashfreeSessionData> {
    if (currency.toLowerCase() !== "inr") {
      throw new MedusaError(MedusaError.Types.INVALID_DATA, "Cashfree payments are in INR only")
    }
    const sessionId = data?.session_id
    if (typeof sessionId !== "string" || !sessionId) {
      throw new MedusaError(MedusaError.Types.INVALID_DATA, "Missing payment session")
    }
    const paise = toPaise(amount)
    if (paise < 100) {
      throw new MedusaError(MedusaError.Types.INVALID_DATA, "Amount too small for online payment")
    }
    const amountRupees = toRupees(paise)
    const suffix = randomBytes(4).toString("hex")
    const orderId = `bmh_${sessionId.replace(/[^a-zA-Z0-9_-]/g, "").slice(-24)}_${suffix}`
    const customerId = String(data?.customer_id || sessionId)
    const order = await this.client().createOrder({
      orderId,
      amountRupees,
      customerId,
      customerPhone: sanitizePhone(data?.customer_phone),
      customerEmail: sanitizeEmail(data?.customer_email),
      customerName: typeof data?.customer_name === "string" ? data.customer_name : undefined,
      tags: { session_id: sessionId },
      returnUrl: this.options_.storefrontUrl
        ? `${this.options_.storefrontUrl.replace(/\/+$/, "")}/en/checkout?cf_order_id={order_id}`
        : undefined,
    })
    if (!order.payment_session_id) {
      throw new MedusaError(MedusaError.Types.UNEXPECTED_STATE, "Cashfree did not return a payment session")
    }
    return {
      cashfree_order_id: order.order_id,
      payment_session_id: order.payment_session_id,
      amount: paise,
      amount_rupees: amountRupees,
      currency: "INR",
      mode: this.mode_,
      session_id: sessionId,
    }
  }

  async initiatePayment({ amount, currency_code, data, context }: InitiatePaymentInput): Promise<InitiatePaymentOutput> {
    const customer = context?.customer
    const merged: Record<string, unknown> = {
      session_id: data?.session_id,
      customer_id: customer?.id ?? data?.customer_id,
      customer_phone: customer?.phone ?? data?.customer_phone,
      customer_email: customer?.email ?? data?.customer_email,
      customer_name: [customer?.first_name, customer?.last_name].filter(Boolean).join(" ") || data?.customer_name,
    }
    const session = await this.newOrder(amount, currency_code, merged)
    return { id: session.cashfree_order_id, data: session, status: PaymentSessionStatus.PENDING }
  }

  async updatePayment({ amount, currency_code, data, context }: UpdatePaymentInput): Promise<UpdatePaymentOutput> {
    const current = data as Partial<CashfreeSessionData> | undefined
    if (current?.cashfree_order_id && current.payment_session_id && current.amount === toPaise(amount)) {
      return { data: current, status: PaymentSessionStatus.PENDING }
    }
    const customer = context?.customer
    return {
      data: await this.newOrder(amount, currency_code, {
        session_id: current?.session_id,
        customer_id: customer?.id,
        customer_phone: customer?.phone,
        customer_email: customer?.email,
        customer_name: [customer?.first_name, customer?.last_name].filter(Boolean).join(" "),
      }),
      status: PaymentSessionStatus.PENDING,
    }
  }

  /** Returns a confirmed SUCCESS payment matching this Cashfree order and exact amount. */
  private async findSuccessfulPayment(session: CashfreeSessionData): Promise<CashfreePayment | null> {
    const payments = await this.client().orderPayments(session.cashfree_order_id)
    return (
      payments.find(
        (p) =>
          p.order_id === session.cashfree_order_id &&
          p.payment_currency === "INR" &&
          Math.round(Number(p.payment_amount) * 100) === session.amount &&
          p.payment_status === "SUCCESS"
      ) ?? null
    )
  }

  async authorizePayment({ data }: AuthorizePaymentInput): Promise<AuthorizePaymentOutput> {
    const session = data as unknown as CashfreeSessionData
    if (!session?.cashfree_order_id || typeof session.amount !== "number") {
      return { status: PaymentSessionStatus.ERROR, data }
    }
    const payment = await this.findSuccessfulPayment(session)
    if (!payment) {
      return { status: PaymentSessionStatus.PENDING, data }
    }
    return {
      status: PaymentSessionStatus.CAPTURED,
      data: { ...session, cf_payment_id: String(payment.cf_payment_id) },
    }
  }

  async capturePayment({ data }: CapturePaymentInput): Promise<CapturePaymentOutput> {
    // Cashfree auto-captures successful UPI/card/netbanking payments.
    return { data }
  }

  async refundPayment({ data, amount }: RefundPaymentInput): Promise<RefundPaymentOutput> {
    const session = data as unknown as CashfreeSessionData
    if (!session?.cashfree_order_id) {
      throw new MedusaError(MedusaError.Types.INVALID_DATA, "No Cashfree payment to refund")
    }
    const refundId = `rf_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`
    await this.client().refund(session.cashfree_order_id, {
      refundId,
      amountRupees: toRupees(toPaise(amount)),
      note: "Brother Men's Hub order refund",
    })
    return { data }
  }

  async cancelPayment({ data }: CancelPaymentInput): Promise<CancelPaymentOutput> {
    // If Medusa failed to complete the order after a Cashfree payment succeeded, refund in full.
    const session = data as unknown as CashfreeSessionData
    if (session?.cashfree_order_id) {
      const payment = await this.findSuccessfulPayment(session).catch(() => null)
      if (payment) {
        const refundId = `cn_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`
        await this.client().refund(session.cashfree_order_id, {
          refundId,
          amountRupees: Number(payment.payment_amount),
          note: "Auto-refund for incomplete order",
        })
      }
    }
    return { data }
  }

  async deletePayment({ data }: DeletePaymentInput): Promise<DeletePaymentOutput> {
    // Unpaid Cashfree orders expire automatically.
    return { data }
  }

  async getPaymentStatus({ data }: GetPaymentStatusInput): Promise<GetPaymentStatusOutput> {
    const session = data as unknown as CashfreeSessionData
    if (!session?.cashfree_order_id) {
      return { status: PaymentSessionStatus.PENDING }
    }
    const payment = await this.findSuccessfulPayment(session)
    return { status: payment ? PaymentSessionStatus.CAPTURED : PaymentSessionStatus.PENDING }
  }

  async retrievePayment({ data }: RetrievePaymentInput): Promise<RetrievePaymentOutput> {
    const session = data as unknown as CashfreeSessionData
    if (session?.cashfree_order_id) {
      const order = await this.client().fetchOrder(session.cashfree_order_id)
      return { data: { ...session, cashfree_status: order.order_status } }
    }
    return { data }
  }

  /**
   * Cashfree PG webhook signature verification:
   * Base64(HMAC-SHA256(secretKey, timestamp + rawBody)) === x-webhook-signature
   */
  verifyWebhook(rawBody: string | Buffer | undefined, signature: unknown, timestamp: unknown): boolean {
    const secret = this.options_.secretKey
    if (!secret || !rawBody || typeof signature !== "string" || typeof timestamp !== "string" || !signature || !timestamp) {
      return false
    }
    const bodyText = Buffer.isBuffer(rawBody) ? rawBody.toString("utf8") : rawBody
    const expected = createHmac("sha256", secret).update(`${timestamp}${bodyText}`).digest()
    let provided: Buffer
    try {
      provided = Buffer.from(signature, "base64")
    } catch {
      return false
    }
    if (provided.length !== expected.length) return false
    return timingSafeEqual(expected, provided)
  }

  /**
   * Cashfree webhook (POST /hooks/payment/cashfree_cashfree).
   * Handles PAYMENT_SUCCESS_WEBHOOK when a customer pays and closes the tab
   * before the storefront calls cart.complete().
   */
  async getWebhookActionAndData(payload: ProviderWebhookPayload["payload"]): Promise<WebhookActionResult> {
    const signature = payload.headers?.["x-webhook-signature"]
    const timestamp = payload.headers?.["x-webhook-timestamp"]
    if (!this.verifyWebhook(payload.rawData as any, signature, timestamp)) {
      this.logger_.warn("Cashfree webhook ignored: bad or missing signature")
      return { action: PaymentActions.NOT_SUPPORTED }
    }
    const body = payload.data as any
    const orderId = body?.data?.order?.order_id
    const status = body?.data?.payment?.payment_status
    if (body?.type !== "PAYMENT_SUCCESS_WEBHOOK" || status !== "SUCCESS" || !orderId) {
      return { action: PaymentActions.NOT_SUPPORTED }
    }
    // Always fetch the authoritative order from Cashfree to read our server-set session_id tag.
    const order = await this.client().fetchOrder(orderId)
    const sessionId = order.order_tags?.session_id
    if (!sessionId) {
      return { action: PaymentActions.NOT_SUPPORTED }
    }
    return {
      action: PaymentActions.AUTHORIZED,
      data: { session_id: sessionId, amount: Number(order.order_amount) },
    }
  }
}

export default CashfreeProviderService
