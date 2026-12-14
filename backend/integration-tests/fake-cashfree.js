// Local fake of the Cashfree PG API v3 endpoints used by the shop (tests & dev only).
// Endpoints:
//   POST /pg/orders
//   GET  /pg/orders/:order_id
//   GET  /pg/orders/:order_id/payments
//   POST /pg/orders/:order_id/refunds
//   POST /test/pay/:order_id   (marks an order PAID with a SUCCESS payment)
//
// Usage:
//   node integration-tests/fake-cashfree.js   (port 9911 or FAKE_CASHFREE_PORT)
// Start backend with:
//   CASHFREE_APP_ID=cf_test_fake CASHFREE_SECRET_KEY=fake-secret CASHFREE_API_BASE=http://127.0.0.1:9911

const { createServer } = require("http")

const APP_ID = "cf_test_fake"
const SECRET_KEY = "fake-secret"

function startFakeCashfree({ port = 0, appId = APP_ID, secretKey = SECRET_KEY } = {}) {
  const state = {
    orders: new Map(),
    payments: new Map(),
    refunds: [],
    pay(orderId, amountRupees) {
      const order = state.orders.get(orderId)
      if (!order) return null
      const payment = {
        cf_payment_id: `cfpay_${state.payments.size + 1}`,
        order_id: orderId,
        payment_amount: amountRupees ?? order.order_amount,
        payment_currency: "INR",
        payment_status: "SUCCESS",
        payment_group: "upi",
      }
      order.order_status = "PAID"
      state.payments.set(payment.cf_payment_id, payment)
      return payment
    },
  }

  const server = createServer((req, res) => {
    let raw = ""
    req.on("data", (c) => (raw += c))
    req.on("end", () => {
      const reply = (status, body) => {
        res.writeHead(status, {
          "content-type": "application/json",
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "content-type, x-client-id, x-client-secret, x-api-version",
        })
        res.end(JSON.stringify(body))
      }
      const path = (req.url || "").split("?")[0]
      let body = {}
      try {
        body = raw ? JSON.parse(raw) : {}
      } catch {
        return reply(400, { message: "bad json" })
      }
      let m
      if (req.method === "OPTIONS") return reply(204, {})

      // Test-only: mark order paid
      if (req.method === "POST" && (m = path.match(/^\/test\/pay\/([^/]+)$/))) {
        const payment = state.pay(m[1], body.amount)
        return payment ? reply(200, payment) : reply(404, { message: "order not found" })
      }

      if (req.headers["x-client-id"] !== appId || req.headers["x-client-secret"] !== secretKey) {
        return reply(401, { message: "invalid credentials" })
      }

      if (req.method === "POST" && path === "/pg/orders") {
        const orderId = body.order_id || `bmh_${Date.now().toString(36)}_${state.orders.size + 1}`
        const order = {
          cf_order_id: `cfo_${state.orders.size + 1}`,
          order_id: orderId,
          order_amount: Number(body.order_amount),
          order_currency: body.order_currency || "INR",
          order_status: "ACTIVE",
          payment_session_id: `session_${orderId}`,
          order_tags: body.order_tags || {},
        }
        state.orders.set(order.order_id, order)
        return reply(200, order)
      }

      if (req.method === "GET" && (m = path.match(/^\/pg\/orders\/([^/]+)\/payments$/))) {
        const list = [...state.payments.values()].filter((p) => p.order_id === m[1])
        return reply(200, list)
      }

      if (req.method === "POST" && (m = path.match(/^\/pg\/orders\/([^/]+)\/refunds$/))) {
        const refund = {
          cf_refund_id: `cfrf_${state.refunds.length + 1}`,
          refund_id: body.refund_id || `rf_${state.refunds.length + 1}`,
          order_id: m[1],
          refund_amount: Number(body.refund_amount),
          refund_status: "SUCCESS",
        }
        state.refunds.push(refund)
        return reply(200, refund)
      }

      if (req.method === "GET" && (m = path.match(/^\/pg\/orders\/([^/]+)$/))) {
        const order = state.orders.get(m[1])
        return order ? reply(200, order) : reply(404, { message: "order not found" })
      }

      reply(404, { message: "not found" })
    })
  })

  return new Promise((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      resolve({
        state,
        url: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise((done) => server.close(() => done())),
      })
    })
  })
}

module.exports = { startFakeCashfree, APP_ID, SECRET_KEY }

if (require.main === module) {
  const port = Number(process.env.FAKE_CASHFREE_PORT || 9911)
  startFakeCashfree({ port }).then(({ url }) => console.log(`Fake Cashfree on ${url}`))
}
