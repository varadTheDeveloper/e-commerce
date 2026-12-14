/**
 * Seller details shown on the legal pages and footer, as India's Consumer Protection
 * (E-Commerce) Rules 2020 and Cashfree website KYC require.
 * Name, GSTIN and email must match backend/src/config/seller.ts (a test checks).
 */
export const SELLER = {
  legalName: "Siddhivinayak Wholesale Kapad Kendra (Prop. Mahesh Jandhe)",
  tradeName: "Siddhivinayak Wholesale Kapad Kendra",
  proprietor: "Mahesh Jandhe",
  address: "Plot No. 29A, Rana Complex, Jawahar Vasti Marg, Chhatrapati Sambhajinagar, Maharashtra 431001",
  storeAddress: "Galli Number 11, Pundlik Nagar, Opp. Sewa Biryani, Chhatrapati Sambhajinagar, Maharashtra 431001",
  /** Courts for disputes (Terms of use) */
  city: "Chhatrapati Sambhajinagar",
  gstin: "27BPRPJ3545N1Z6",
  email: "jmventures.pvt@gmail.com",
  phone: "+91 80103 98886",
  secondaryPhone: "+91 91464 61333",
  /** Customer care hours, in English; the pages translate the days */
  hours: { from: "10:00", to: "21:00" },
  /** Grievance officer (E-Commerce Rules 2020, rule 4) */
  grievance: {
    name: "Mahesh Jandhe",
    email: "jmventures.pvt@gmail.com",
    phone: "+91 80103 98886",
  },
  /** Shown as "Last updated" on the legal pages */
  policiesUpdated: "2026-12-14",
  /** Production legal pages enabled for live store & Cashfree KYC */
  policiesDraft: false,
} as const
