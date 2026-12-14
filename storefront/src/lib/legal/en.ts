// Legal and help pages, in English (defines the shape for hi and mr).
// {placeholders} are filled from src/config/seller.ts and brand.ts.
// A line starting with "- " is shown as a list item.
// DRAFT: a lawyer must review this wording before launch.

export const POLICY_SLUGS = ["about", "contact", "shipping", "returns-policy", "privacy", "terms", "grievance", "faq"] as const
export type PolicySlug = (typeof POLICY_SLUGS)[number]

export type PolicyPage = {
  title: string
  /** Search engine description */
  description: string
  intro?: string
  sections: { heading: string; body: string[] }[]
}

export type PolicyTexts = {
  draft: string
  updated: string
  days: string
  pages: Record<PolicySlug, PolicyPage>
}

const en: PolicyTexts = {
  draft: "Draft for testing. This page has sample details and will be checked before the shop opens.",
  updated: "Last updated: {date}",
  days: "Monday to Saturday",
  pages: {
    about: {
      title: "About us",
      description: "Who we are and how we make our clothes.",
      intro: "{brand} brings everyday streetwear, shirts, baggy denim, winterwear, ethnic wear, and footwear for men across India at honest prices.",
      sections: [
        {
          heading: "Who we are",
          body: [
            "{brand} (brothermenshub.in) is operated by {legalName}, registered at {address} (GSTIN: {gstin}).",
            "Retail Store & Dispatch Hub: {storeAddress}.",
            "Every garment and footwear piece is quality-checked at our hub before packing and dispatch.",
          ],
        },
        {
          heading: "Our promise",
          body: [
            "- Transparent pricing: every price shown includes GST.",
            "- Free delivery across India on orders of ₹{freeFrom} and above.",
            "- {returnDays}-day size exchange (free at our Chhatrapati Sambhajinagar store, or via courier across India) and instant replacement/refund for damaged or wrong items.",
            "- Cash on delivery available across India for orders up to ₹{codMax}.",
          ],
        },
      ],
    },
    contact: {
      title: "Contact us",
      description: "How to reach our customer care team.",
      intro: "We are happy to help with orders, sizes, delivery and returns.",
      sections: [
        {
          heading: "Customer care",
          body: ["Email: {email}", "Phone: {phone}", "Hours: {days}, {hoursFrom} to {hoursTo}"],
        },
        {
          heading: "Registered Seller & Retail Store",
          body: [
            "Legal / Trade Name: {legalName}",
            "Registered Office: {address}",
            "Retail Store & Dispatch Hub: {storeAddress}",
            "GSTIN: {gstin}",
          ],
        },
        {
          heading: "Complaints",
          body: ["If we have not solved your problem, write to our Grievance Officer (see the Grievance officer page)."],
        },
      ],
    },
    shipping: {
      title: "Shipping policy",
      description: "Delivery charges, times and cash on delivery.",
      sections: [
        {
          heading: "Where we deliver",
          body: [
            "We deliver across India through courier partners. Enter your pincode on a product page to see if we deliver there and the expected delivery date.",
          ],
        },
        {
          heading: "Delivery charges",
          body: ["- Free delivery when your items total ₹{freeFrom} or more.", "- Below that, delivery costs ₹{fee}.", "The full amount is shown before you pay."],
        },
        {
          heading: "Delivery time",
          body: [
            "Orders are usually packed within 1–2 working days. Delivery then takes about 2–7 days, depending on your pincode. The date on the product page and at checkout is an estimate.",
          ],
        },
        {
          heading: "Cash on delivery",
          body: ["Cash on delivery is available for orders up to ₹{codMax}, where the courier can collect cash. We may confirm cash orders with a code sent by SMS."],
        },
        {
          heading: "Tracking and cancelling",
          body: [
            "You get an email (and SMS) when your order is shipped, out for delivery and delivered. You can follow it under My orders.",
            "You can cancel an order from My orders until it is shipped. Online payments are then refunded in full.",
          ],
        },
      ],
    },
    "returns-policy": {
      title: "Returns and exchange policy",
      description: "How to return an item or exchange it for another size.",
      sections: [
        {
          heading: "Within {returnDays} days — Size exchange",
          body: [
            "You can request a size exchange within {returnDays} days of delivery. Go to My orders, open the order and choose Return or exchange.",
            "The item must be unused, unwashed, and in its original packaging with all tags intact. Each item can be exchanged once.",
            "- At our Chhatrapati Sambhajinagar store ({storeAddress}): Free instant size exchange.",
            "- By courier (Maharashtra): ₹{exchangeFeeMh} pickup and redelivery fee.",
            "- By courier (Rest of India): ₹{exchangeFeeIndia} pickup and redelivery fee.",
            "Once your returned item passes quality check at our hub, we dispatch the replacement size. If your requested size is out of stock, we issue 100% Store Credit (valid for 6 months) so you can choose any other product on {brand}.",
          ],
        },
        {
          heading: "Damaged or wrong item (Free replacement or refund)",
          body: [
            "If an item arrives damaged, defective, or different from what you ordered, raise a request within 48 hours of delivery with a clear photo and an uncut 360-degree unboxing video from opening the sealed parcel.",
            "Reverse pickup is 100% free, and you can choose either a free replacement or a full refund.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "- Paid online (Cashfree Payments): refunded to your original UPI, card, or bank account within 5–7 working days after we receive and verify the item.",
            "- Cash on delivery: refunded to the UPI ID or bank account you provide in the return form within 5–7 working days after quality check.",
            "Delivery and COD charges are non-refundable unless the item arrived damaged or wrong.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy policy",
      description: "What personal data we collect, why, and your rights.",
      intro:
        "This policy explains how {legalName} (\"we\") uses your personal data when you shop at {brand}, under India's Digital Personal Data Protection Act, 2023.",
      sections: [
        {
          heading: "What we collect",
          body: [
            "- Your mobile number, to log you in with a one-time code.",
            "- Your name, and email if you give it.",
            "- Delivery addresses and your orders.",
            "- For returns: the reason, any photos you add, and (for cash orders) the UPI ID or bank account for your refund.",
            "We do not see or store your card or UPI PIN details: online payments are handled securely by Cashfree Payments.",
          ],
        },
        {
          heading: "Why we use it",
          body: [
            "To create your account, deliver your orders, send updates about them by email and SMS, handle returns and refunds, prevent fraud, and keep the records the law requires. We do not send advertising and we do not sell your data.",
          ],
        },
        {
          heading: "Who we share it with",
          body: [
            "Only what each one needs to do its job for us:",
            "- Cashfree Payments (online payments & refunds)",
            "- Shiprocket and its courier partners (delivery and return pickup)",
            "- Message Central (SMS) and Resend (email)",
            "- Amazon Web Services (where our website and data are hosted)",
            "We may also share data when the law requires it.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "- Account details: until you delete your account.",
            "- Orders and invoices: as long as tax law requires (usually up to 8 years), even after you delete your account.",
            "- Refund bank or UPI details: deleted as soon as the refund is sent or the request is closed.",
          ],
        },
        {
          heading: "Cookies",
          body: ["We use only the cookies the shop needs to work: your login, your bag and your language. We do not use advertising or tracking cookies."],
        },
        {
          heading: "Your rights",
          body: [
            "- See and correct your details under My account.",
            "- Delete your account under My account → Profile. Your personal details are removed at once (orders are kept, as above).",
            "- Withdraw your consent by deleting your account.",
            "- Nominate someone to act for you, or complain to our Grievance Officer: {grievanceEmail}.",
            "If you are not satisfied with our answer, you can complain to the Data Protection Board of India.",
          ],
        },
        {
          heading: "Age",
          body: ["You must be 18 or older to create an account."],
        },
        {
          heading: "Changes",
          body: ["If we change this policy, we update the date at the top and, for important changes, tell you by email or on the website."],
        },
      ],
    },
    terms: {
      title: "Terms of use",
      description: "The rules for using this website and buying from us.",
      intro: "By using this website or placing an order you agree to these terms. The seller is {legalName}, {address} (GSTIN {gstin}).",
      sections: [
        {
          heading: "Your account",
          body: ["You log in with your mobile number and a one-time code. Keep your phone safe: orders placed from your account are treated as yours."],
        },
        {
          heading: "Prices and orders",
          body: [
            "Prices are in Indian rupees and include GST. Delivery charges are shown before you pay. An order is accepted when you receive the order confirmation. We may cancel an order (and refund it in full) if an item is out of stock or the price shown was clearly wrong.",
            "Colours may look slightly different on screens. Size charts are a guide.",
          ],
        },
        {
          heading: "Payment",
          body: ["You can pay online through Cashfree Payments (UPI, cards, net banking) or by cash on delivery (see the Shipping policy)."],
        },
        {
          heading: "Delivery, cancellation and returns",
          body: ["See our Shipping policy and our Returns and exchange policy."],
        },
        {
          heading: "Use of the website",
          body: ["Do not misuse the website, try to break its security, or use it for anything unlawful. The website's source code is open source (GPL-3.0); the brand name, logo and photos are not."],
        },
        {
          heading: "Liability",
          body: ["We are responsible for the products we sell as Indian consumer law requires. Nothing in these terms limits your rights under the Consumer Protection Act, 2019."],
        },
        {
          heading: "Law and disputes",
          body: ["These terms follow the laws of India. Courts at {city} have jurisdiction, without affecting your right to approach a consumer commission."],
        },
      ],
    },
    grievance: {
      title: "Grievance officer",
      description: "How to make a complaint and how we handle it.",
      intro: "Under the Consumer Protection (E-Commerce) Rules, 2020 and the Digital Personal Data Protection Act, 2023, you can raise a complaint with our Grievance Officer.",
      sections: [
        {
          heading: "Grievance Officer",
          body: ["{grievanceName}", "{legalName}, {address}", "Email: {grievanceEmail}", "Phone: {grievancePhone} ({days}, {hoursFrom} to {hoursTo})"],
        },
        {
          heading: "How we handle complaints",
          body: [
            "Please give your order number and describe the problem. We acknowledge your complaint within 48 hours and aim to resolve it within one month.",
          ],
        },
        {
          heading: "Other help",
          body: ["You can also contact the National Consumer Helpline: call 1915 or visit consumerhelpline.gov.in."],
        },
      ],
    },
    faq: {
      title: "Frequently asked questions",
      description: "Answers about orders, delivery, payment, sizes and returns.",
      sections: [
        { heading: "How do I find my size?", body: ["Each product page has a size chart. If you are between two sizes, choose the larger one for a relaxed fit."] },
        { heading: "When will my order arrive?", body: ["Enter your pincode on the product page to see the expected delivery date. Most orders arrive within 2–7 days of being shipped."] },
        { heading: "Is delivery free?", body: ["Yes, on orders of ₹{freeFrom} and above. Below that, delivery costs ₹{fee}."] },
        { heading: "Can I pay cash on delivery?", body: ["Yes, for orders up to ₹{codMax} where the courier can collect cash."] },
        { heading: "How do I track my order?", body: ["Log in and open My orders. You also get an email (and SMS) at each step."] },
        { heading: "Can I cancel my order?", body: ["Yes, from My orders, until it is shipped."] },
        { heading: "How do returns and exchanges work?", body: ["Within {returnDays} days of delivery, open the order under My orders to request a size exchange (free at our Chhatrapati Sambhajinagar store, ₹{exchangeFeeMh} courier in Maharashtra, ₹{exchangeFeeIndia} Pan-India; Store Credit if size is sold out). Damaged or wrong items get free pickup and full refund/replacement with an unboxing video."] },
        { heading: "When do I get my refund?", body: ["Usually within 5–7 working days after we receive the returned item."] },
      ],
    },
  },
}

export default en
