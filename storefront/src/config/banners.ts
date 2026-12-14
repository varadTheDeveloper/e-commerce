/**
 * Home page banner photos for Brother Men's Hub (brothermenshub.in).
 * Free Unsplash menswear photography used as initial campaign visuals;
 * swap with in-house store/model campaign photos anytime.
 */
export type Banner = {
  url: string
  alt: string | null
  credit: { name: string; profile: string; photo: string }
}

export const BANNERS: Record<"streetwear" | "shirts" | "festive", Banner> = {
  streetwear: {
    url: "https://images.unsplash.com/photo-1726140872004-850c80900ae3?ixid=M3wxMDk4MzYwfDB8MXxzZWFyY2h8MXx8bWFuJTIwYmxhY2slMjB0LXNoaXJ0fGVufDF8MXx8fDE3OTE2NTA2OTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&crop=faces,entropy&w=1600&h=2000&q=80",
    alt: "Men's streetwear oversized tees, baggy jeans, and hoodies at Brother Men's Hub",
    credit: {
      name: "Tim Bernhard",
      profile: "https://unsplash.com/@bernhardvisuals?utm_source=brother_mens_hub&utm_medium=referral",
      photo: "https://unsplash.com/photos/a-young-man-standing-on-a-skateboard-on-a-city-street-pYDQyzThtLE?utm_source=brother_mens_hub&utm_medium=referral",
    },
  },
  shirts: {
    url: "https://images.unsplash.com/photo-1612541122840-bf7071c968a2?ixid=M3wxMDk4MzYwfDB8MXxzZWFyY2h8MXx8bWFuJTIwd2hpdGUlMjBzaGlydHxlbnwxfDF8fHwxNzkxNjUwNjg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&crop=faces,entropy&w=1600&h=2000&q=80",
    alt: "Men's linen boxy shirts and baggy denim fits at Brother Men's Hub",
    credit: {
      name: "Jeremy McGilvrey",
      profile: "https://unsplash.com/@jeremy_mcgilvrey?utm_source=brother_mens_hub&utm_medium=referral",
      photo: "https://unsplash.com/photos/man-in-white-dress-shirt-and-blue-denim-jeans-20oegq2JDYU?utm_source=brother_mens_hub&utm_medium=referral",
    },
  },
  festive: {
    url: "https://images.unsplash.com/photo-1770359993283-a2c2f386584e?ixid=M3wxMDk4MzYwfDB8MXxzZWFyY2h8N3x8bWFuJTIwZmVzdGl2ZSUyMGt1cnRhfGVufDF8MXx8fDE3OTE2NTA2ODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&crop=faces,entropy&w=1600&h=2000&q=80",
    alt: "Men's festive kurta pajama sets starting Rs. 549",
    credit: {
      name: "Noor Alam",
      profile: "https://unsplash.com/@itsmenoor2022?utm_source=brother_mens_hub&utm_medium=referral",
      photo: "https://unsplash.com/photos/a-man-in-a-blue-kurta-and-pants-smiles-sLRFg-VC2FY?utm_source=brother_mens_hub&utm_medium=referral",
    },
  },
}

/** Curated @brother_mens_hub_02 Instagram Reels linked directly to shop products. */
export type ReelDrop = {
  id: string
  title: { en: string; hi: string; mr: string }
  priceLabel: string
  reelUrl: string
  productHandle: string
  image: string
}

export const REEL_DROPS: ReelDrop[] = [
  {
    id: "baggy-jeans",
    title: { en: "Wixxr Baggy Jeans", hi: "विक्सर बैगी जींस", mr: "विक्सर बॅगी जीन्स" },
    priceLabel: "₹590",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/DgMjLPHsJQz/",
    productHandle: "wixxr-baggy-jeans",
    image: "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?auto=format&fit=crop&w=600&h=900&q=80",
  },
  {
    id: "linen-boxy",
    title: { en: "Linen Boxy Shirt", hi: "लिनन बॉक्सी शर्ट", mr: "लिनन बॉक्सी शर्ट" },
    priceLabel: "₹490",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/DfTwdtvszrW/",
    productHandle: "linen-boxy-shirt",
    image: "https://images.unsplash.com/photo-1627686011747-74adda3d2343?auto=format&fit=crop&w=600&h=900&q=80",
  },
  {
    id: "oversized-tee",
    title: { en: "Down-Shoulder Tee", hi: "डाउन-शोल्डर टी-शर्ट", mr: "डाऊन-शोल्डर टी-शर्ट" },
    priceLabel: "₹290",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/De6n3Y4trNW/",
    productHandle: "down-shoulder-oversized-tee",
    image: "https://images.unsplash.com/photo-1666358777322-a25eda95848f?auto=format&fit=crop&w=600&h=900&q=80",
  },
  {
    id: "zipper-hoodie",
    title: { en: "Zipper Fleece Hoodie", hi: "ज़िपर फ़्लीस हुडी", mr: "झिपर फ्लीस हुडी" },
    priceLabel: "₹649",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/DgumyXWIkbh/",
    productHandle: "zipper-fleece-hoodie",
    image: "https://images.unsplash.com/photo-1688111421205-a0a85415b224?auto=format&fit=crop&w=600&h=900&q=80",
  },
  {
    id: "imported-jacket",
    title: { en: "Imported Street Jacket", hi: "इंपोर्टेड स्ट्रीट जैकेट", mr: "इम्पोर्टेड स्ट्रीट जॅकेट" },
    priceLabel: "₹890",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/Df_VoQFM9JH/",
    productHandle: "imported-street-jacket",
    image: "https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?auto=format&fit=crop&w=600&h=900&q=80",
  },
  {
    id: "kurta-set",
    title: { en: "Kurta Pajama Set", hi: "कुर्ता पजामा सेट", mr: "कुर्ता पायजामा सेट" },
    priceLabel: "₹549",
    reelUrl: "https://www.instagram.com/brother_mens_hub_02/reel/DfJs902sw3D/",
    productHandle: "festive-kurta-pajama-set",
    image: "https://images.unsplash.com/photo-1785612824298-362f5a8dfe78?auto=format&fit=crop&w=600&h=900&q=80",
  },
]
