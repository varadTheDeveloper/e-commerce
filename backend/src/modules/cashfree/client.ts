// Lightweight client for Cashfree Payment Gateway (PG) API v3.
// https://www.cashfree.com/docs/api-reference/payments/latest
// Amounts in Cashfree PG API are in major units (INR rupees, up to 2 decimal places).

export const CASHFREE_API_VERSION = "2023-08-01"

export type CashfreeOrder = {
  cf_order_id?: string | number
  order_id: string
  order_amount: number
  order_currency: string
  order_status: string
  payment_session_id?: string
  order_tags?: Record<string, string> | null
}

export type CashfreePayment = {
  cf_payment_id: string | number
  order_id: string
  payment_amount: number
  payment_currency: string
  /** SUCCESS | NOT_ATTEMPTED | FAILED | USER_DROPPED | VOID | CANCELLED | PENDING */
  payment_status: string
  payment_group?: string
}

export type CashfreeRefund = {
  cf_refund_id?: string | number
  refund_id: string
  order_id: string
  refund_amount: number
  refund_status: string
}

export class CashfreeError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

const TIMEOUT_MS = 15_000

export class CashfreeClient {
  private readonly baseUrl: string

  constructor(
    private readonly clientId: string,
    private readonly clientSecret: string,
    env: "sandbox" | "production" = "sandbox",
    apiBaseUrl?: string,
    private readonly fetchImpl: typeof fetch = fetch
  ) {
    this.baseUrl = (apiBaseUrl || (env === "production" ? "https://api.cashfree.com" : "https://sandbox.cashfree.com")).replace(/\/+$/, "")
  }

  private async request<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
    const res = await this.fetchImpl(`${this.baseUrl}/pg${path}`, {
      method,
      headers: {
        "x-client-id": this.clientId,
        "x-client-secret": this.clientSecret,
        "x-api-version": CASHFREE_API_VERSION,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    let json: any = null
    try {
      json = await res.json()
    } catch {
      // empty or non-JSON body
    }
    if (!res.ok) {
      const reason = typeof json?.message === "string" ? json.message.slice(0, 200) : ""
      throw new CashfreeError(`Cashfree ${method} ${path.split("/")[1]} failed (HTTP ${res.status}) ${reason}`.trim(), res.status)
    }
    return json as T
  }

  createOrder(input: {
    orderId: string
    amountRupees: number
    customerId: string
    customerPhone: string
    customerEmail: string
    customerName?: string
    tags: Record<string, string>
    returnUrl?: string
  }) {
    return this.request<CashfreeOrder>("POST", "/orders", {
      order_id: input.orderId.slice(0, 45),
      order_amount: input.amountRupees,
      order_currency: "INR",
      customer_details: {
        customer_id: input.customerId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 45) || "customer",
        customer_phone: input.customerPhone,
        customer_email: input.customerEmail,
        ...(input.customerName ? { customer_name: input.customerName.slice(0, 100) } : {}),
      },
      order_tags: input.tags,
      ...(input.returnUrl ? { order_meta: { return_url: input.returnUrl } } : {}),
    })
  }

  fetchOrder(orderId: string) {
    return this.request<CashfreeOrder>("GET", `/orders/${encodeURIComponent(orderId)}`)
  }

  async orderPayments(orderId: string): Promise<CashfreePayment[]> {
    const res = await this.request<CashfreePayment[] | { data?: CashfreePayment[] }>(
      "GET",
      `/orders/${encodeURIComponent(orderId)}/payments`
    )
    return Array.isArray(res) ? res : res?.data ?? []
  }

  refund(orderId: string, input: { refundId: string; amountRupees: number; note?: string }) {
    return this.request<CashfreeRefund>("POST", `/orders/${encodeURIComponent(orderId)}/refunds`, {
      refund_id: input.refundId.slice(0, 40),
      refund_amount: input.amountRupees,
      refund_currency: "INR",
      ...(input.note ? { refund_note: input.note.slice(0, 100) } : {}),
    })
  }
}
