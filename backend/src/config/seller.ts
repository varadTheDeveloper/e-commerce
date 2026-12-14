// Seller details printed on GST invoices and used for Shiprocket pickup / returns.
// Registered under GSTIN 27BPRPJ3545N1Z6 (Siddhivinayak Wholesale Kapad Kendra).

export const SELLER = {
  /** Brand name shown in emails, SMS and storefront */
  brandName: process.env.STORE_NAME || "Brother Men's Hub",
  legalName: "Siddhivinayak Wholesale Kapad Kendra (Prop. Mahesh Jandhe)",
  address: [
    "Plot No. 29A, Rana Complex, Jawahar Vasti Marg",
    "Chhatrapati Sambhajinagar, Maharashtra 431001",
  ],
  gstin: "27BPRPJ3545N1Z6",
  /** GST state code of the seller (27 = Maharashtra) */
  stateCode: "27",
  state: "Maharashtra",
  email: "jmventures.pvt@gmail.com",
  /** Pickup address as named in the Shiprocket panel (Settings -> Pickup addresses), and its pincode */
  pickupLocation: "Primary",
  pickupPincode: "431001",
  /** Retail store & dispatch/returns hub */
  warehouse: {
    name: "Brother Men's Hub",
    address: "Galli Number 11, Pundlik Nagar, Opp. Sewa Biryani",
    city: "Chhatrapati Sambhajinagar",
    state: "Maharashtra",
    pincode: "431001",
    phone: "8010398886",
  },
  /** Invoice numbers look like BMH/2026-27/000123 (max 16 characters) */
  invoicePrefix: "BMH",
} as const
