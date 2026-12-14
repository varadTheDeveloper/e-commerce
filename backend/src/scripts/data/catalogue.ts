/**
 * Brother Men's Hub (brothermenshub.in) product catalogue used by `yarn seed`.
 * Prices and categories mirror @brother_mens_hub_02 real shop inventory.
 *
 * Base text (stored on the product) is English (en-IN). Hindi (hi-IN) and
 * Marathi (mr-IN) go into Medusa's translation module.
 *
 * Prices are in INR rupees. `mrp` is the base price; `price` is the selling
 * price, applied through an active price list so product cards show MRP & % OFF.
 */

export type Locale = "hi-IN" | "mr-IN"

export type Text = { en: string; hi: string; mr: string }

export type CategoryDef = {
  handle: string
  parent?: string
  name: Text
  rank: number
}

export type ProductDef = {
  handle: string
  categories: string[]
  collections?: string[]
  /** Small tag on product cards */
  badge?: "bestseller"
  colours: string[]
  sizes: string[]
  mrp: number
  price: number
  weight: number
  title: Text
  description: Text
  material: Text
  metadata: {
    fabric: "cotton" | "linen" | "silk" | "denim" | "rayon" | "fleece"
    fit: "regular" | "slim" | "relaxed"
    size_chart: "men-top" | "men-bottom" | "men-kurta"
    care: "machine-cold" | "dry-clean" | "hand-wash"
    country_of_origin: "IN"
    /** HSN code for the GST invoice (4 digits; confirm with CA) */
    hsn: string
  }
  /** Stock per variant; `${size}/${colour}` overrides the default of 40. */
  stock?: Record<string, number>
}

export const LOCALES = [
  { code: "en-IN", name: "English (India)" },
  { code: "hi-IN", name: "Hindi (India)" },
  { code: "mr-IN", name: "Marathi (India)" },
]

const TOPS = ["M", "L", "XL", "XXL"]
const TEES = ["M", "L", "XL"]
const JEANS = ["28", "30", "32", "34", "36"]
const KURTAS = ["36", "38", "40", "42"]

export const CATEGORIES: CategoryDef[] = [
  { handle: "shirts", name: { en: "Shirts", hi: "शर्ट्स", mr: "शर्ट्स" }, rank: 0 },
  { handle: "t-shirts", name: { en: "T-Shirts", hi: "टी-शर्ट्स", mr: "टी-शर्ट्स" }, rank: 1 },
  { handle: "jeans", name: { en: "Baggy Jeans", hi: "बैगी जींस", mr: "बॅगी जीन्स" }, rank: 2 },
  { handle: "winterwear", name: { en: "Hoodies & Jackets", hi: "हुडी और जैकेट", mr: "हुडी आणि जॅकेट" }, rank: 3 },
  { handle: "ethnic", name: { en: "Kurta Sets", hi: "कुर्ता सेट", mr: "कुर्ता सेट" }, rank: 4 },
  { handle: "combos", name: { en: "Value Combos", hi: "कॉम्बो ऑफ़र", mr: "कॉम्बो ऑफर" }, rank: 5 },
]

export const COLLECTIONS: { handle: string; title: Text }[] = [
  { handle: "new-arrivals", title: { en: "New Drops", hi: "नए ड्रॉप्स", mr: "नवीन ड्रॉप्स" } },
  { handle: "combos", title: { en: "Value Combos", hi: "कॉम्बो डील्स", mr: "कॉम्बो डील्स" } },
  { handle: "festive", title: { en: "Festive & Ethnic", hi: "त्योहार संग्रह", mr: "सणासुदीचा संग्रह" } },
]

export const PRODUCTS: ProductDef[] = [
  {
    handle: "down-shoulder-oversized-tee",
    categories: ["t-shirts"],
    collections: ["new-arrivals"],
    colours: ["black", "white"],
    sizes: TEES,
    mrp: 599,
    price: 290,
    weight: 240,
    title: {
      en: "Down-Shoulder Oversized T-Shirt",
      hi: "डाउन-शोल्डर ओवरसाइज़्ड टी-शर्ट",
      mr: "डाऊन-शोल्डर ओव्हरसाइज्ड टी-शर्ट",
    },
    description: {
      en: "Heavyweight breathable cotton down-shoulder tee with a relaxed streetwear drape. Perfect for college, travel, and daily wear.",
      hi: "आरामदायक कॉटन डाउन-शोल्डर ओवरसाइज़्ड टी-शर्ट। कॉलेज, ट्रैवल और रोज़ पहनने के लिए बेहतरीन।",
      mr: "आरामदायी कॉटन डाऊन-शोल्डर ओव्हरसाइज्ड टी-शर्ट. कॉलेज, प्रवास आणि रोजच्या वापरासाठी उत्तम.",
    },
    material: { en: "100% Combed Cotton", hi: "100% कॉम्ब्ड कॉटन", mr: "100% कॉम्ब्ड कॉटन" },
    metadata: { fabric: "cotton", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6109" },
    stock: { "XL/black": 0, "M/white": 3 },
    badge: "bestseller",
  },
  {
    handle: "linen-boxy-shirt",
    categories: ["shirts"],
    collections: ["new-arrivals"],
    colours: ["beige", "navy", "grey"],
    sizes: TOPS,
    mrp: 999,
    price: 490,
    weight: 260,
    title: {
      en: "Linen Boxy Fit Casual Shirt",
      hi: "लिनन बॉक्सी फ़िट कैज़ुअल शर्ट",
      mr: "लिनन बॉक्सी फिट कॅज्युअल शर्ट",
    },
    description: {
      en: "Airy linen-cotton blend shirt cut in a modern boxy silhouette. Keeps you cool all day while looking sharp with baggy jeans or chinos.",
      hi: "हवादार लिनन-कॉटन ब्लेंड बॉक्सी शर्ट। बैगी जींस या चिनोज़ के साथ स्मार्ट और कूल लुक देता है।",
      mr: "हवेशीर लिनन-कॉटन ब्लेंड बॉक्सी शर्ट. बॅगी जीन्स किंवा चिनोजसोबत स्मार्ट आणि कूल लूक देतो.",
    },
    material: { en: "Linen Cotton Blend", hi: "लिनन कॉटन ब्लेंड", mr: "लिनन कॉटन ब्लेंड" },
    metadata: { fabric: "linen", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6205" },
    badge: "bestseller",
  },
  {
    handle: "polo-linen-shirt",
    categories: ["shirts"],
    collections: ["new-arrivals"],
    colours: ["white", "sky-blue"],
    sizes: TOPS,
    mrp: 999,
    price: 490,
    weight: 260,
    title: {
      en: "Polo Collar Linen Blend Shirt",
      hi: "पोलो कॉलर लिनन ब्लेंड शर्ट",
      mr: "पोलो कॉलर लिनन ब्लेंड शर्ट",
    },
    description: {
      en: "Clean polo-collar linen shirt crafted for effortless smart-casual styling from college to weekend outings.",
      hi: "क्लीन पोलो-कॉलर लिनन शर्ट, कॉलेज से लेकर वीकेंड आउटिंग तक स्मार्ट-कैज़ुअल लुक के लिए।",
      mr: "क्लीन पोलो-कॉलर लिनन शर्ट, कॉलेजपासून वीकेंड आउटिंगपर्यंत स्मार्ट-कॅज्युअल लूकसाठी.",
    },
    material: { en: "Linen Cotton Blend", hi: "लिनन कॉटन ब्लेंड", mr: "लिनन कॉटन ब्लेंड" },
    metadata: { fabric: "linen", fit: "regular", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6205" },
  },
  {
    handle: "wixxr-baggy-jeans",
    categories: ["jeans"],
    collections: ["new-arrivals"],
    colours: ["indigo", "black", "grey"],
    sizes: JEANS,
    mrp: 1199,
    price: 590,
    weight: 560,
    title: {
      en: "Wixxr Baggy Fit Street Denim Jeans",
      hi: "विक्सर बैगी फ़िट स्ट्रीट डेनिम जींस",
      mr: "विक्सर बॅगी फिट स्ट्रीट डेनिम जीन्स",
    },
    description: {
      en: "Our viral wide-leg baggy fit jeans in sturdy washed denim with deep utility pockets and clean fall over sneakers.",
      hi: "हमारी वायरल वाइड-लेग बैगी फ़िट डेनिम जींस। मज़बूत वॉश्ड डेनिम और स्नीकर्स के साथ शानदार फ़ॉल।",
      mr: "आमची व्हायरल वाइड-लेग बॅगी फिट डेनिम जीन्स. मजबूत वॉश्ड डेनिम आणि स्नीकर्सवर उत्तम फॉल.",
    },
    material: { en: "100% Washed Cotton Denim", hi: "100% वॉश्ड कॉटन डेनिम", mr: "100% वॉश्ड कॉटन डेनिम" },
    metadata: { fabric: "denim", fit: "relaxed", size_chart: "men-bottom", care: "machine-cold", country_of_origin: "IN", hsn: "6203" },
    stock: { "36/grey": 3 },
    badge: "bestseller",
  },
  {
    handle: "imported-sweatshirt",
    categories: ["winterwear"],
    collections: ["new-arrivals"],
    colours: ["grey", "black"],
    sizes: TOPS,
    mrp: 899,
    price: 450,
    weight: 420,
    title: {
      en: "Imported Fleece Crew Sweatshirt",
      hi: "इंपोर्टेड फ़्लीस क्रू स्वेटशर्ट",
      mr: "इम्पोर्टेड फ्लीस क्रू स्वेटशर्ट",
    },
    description: {
      en: "Warm brushed-fleece crew sweatshirt with ribbed cuffs and hem. Soft on the inside and crisp outside.",
      hi: "गर्म ब्रश्ड-फ़्लीस क्रू स्वेटशर्ट, रिब्ड कफ़्स और हेम के साथ। अंदर से मुलायम, बाहर से स्मार्ट।",
      mr: "उबदार ब्रश्ड-फ्लीस क्रू स्वेटशर्ट, रिब्ड कफ्स व हेमसह. आतून मऊ आणि बाहेरून स्मार्ट.",
    },
    material: { en: "Brushed Cotton Fleece", hi: "ब्रश्ड कॉटन फ़्लीस", mr: "ब्रश्ड कॉटन फ्लीस" },
    metadata: { fabric: "fleece", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6110" },
  },
  {
    handle: "imported-pullover-hoodie",
    categories: ["winterwear"],
    collections: ["new-arrivals"],
    colours: ["grey", "black"],
    sizes: TOPS,
    mrp: 999,
    price: 490,
    weight: 480,
    title: {
      en: "Imported Street Pullover Hoodie",
      hi: "इंपोर्टेड स्ट्रीट पुलओवर हुडी",
      mr: "इम्पोर्टेड स्ट्रीट पुलओव्हर हुडी",
    },
    description: {
      en: "Cozy winter pullover hoodie with kangaroo pocket and structured hood. Built for evening rides and casual layering.",
      hi: "आरामदायक विंटर पुलओवर हुडी, कंगारू पॉकेट और मज़बूत हुड के साथ। शाम की राइड और लेयरिंग के लिए बढ़िया।",
      mr: "आरामदायी विंटर पुलओव्हर हुडी, कांगारू पॉकेट आणि मजबूत हुडसह. संध्याकाळच्या राइडसाठी उत्तम.",
    },
    material: { en: "Heavy Cotton Fleece", hi: "हेवी कॉटन फ़्लीस", mr: "हेवी कॉटन फ्लीस" },
    metadata: { fabric: "fleece", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6110" },
    badge: "bestseller",
  },
  {
    handle: "zipper-fleece-hoodie",
    categories: ["winterwear"],
    collections: ["new-arrivals"],
    colours: ["grey", "navy"],
    sizes: ["L", "XL", "XXL"],
    mrp: 1299,
    price: 649,
    weight: 520,
    title: {
      en: "Heavyweight Zipper Hoodie",
      hi: "हेवीवेट ज़िपर हुडी",
      mr: "हेवीवेट झिपर हुडी",
    },
    description: {
      en: "Full-zip heavyweight fleece hoodie with smooth metal zip and twin side pockets. Easy to throw over any tee.",
      hi: "फ़ुल-ज़िप हेवीवेट फ़्लीस हुडी, स्मूद मेटल ज़िप और साइड पॉकेट्स के साथ। किसी भी टी-शर्ट के ऊपर आसानी से पहनें।",
      mr: "फुल-झिप हेवीवेट फ्लीस हुडी, स्मूद मेटल झिप आणि साइड पॉकेट्ससह. कोणत्याही टी-शर्टवर सहज घाला.",
    },
    material: { en: "Heavy Cotton Fleece", hi: "हेवी कॉटन फ़्लीस", mr: "हेवी कॉटन फ्लीस" },
    metadata: { fabric: "fleece", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6110" },
  },
  {
    handle: "imported-street-jacket",
    categories: ["winterwear"],
    collections: ["new-arrivals"],
    colours: ["black", "navy"],
    sizes: TOPS,
    mrp: 1799,
    price: 890,
    weight: 600,
    title: {
      en: "Imported Winter Street Jacket",
      hi: "इंपोर्टेड विंटर स्ट्रीट जैकेट",
      mr: "इम्पोर्टेड विंटर स्ट्रीट जॅकेट",
    },
    description: {
      en: "Clean structured winter street jacket with warm inner lining and secure front closure. Pairs effortlessly with baggy denim.",
      hi: "गर्म इनर लाइनिंग और स्ट्रक्चर्ड फ़िट के साथ विंटर स्ट्रीट जैकेट। बैगी डेनिम के साथ शानदार जमता है।",
      mr: "उबदार इनर लायनिंग आणि स्ट्रक्चर्ड फिटसह विंटर स्ट्रीट जॅकेट. बॅगी डेनिमवर उत्कृष्ट दिसतो.",
    },
    material: { en: "Cotton Blend Twill", hi: "कॉटन ब्लेंड ट्विल", mr: "कॉटन ब्लेंड ट्विल" },
    metadata: { fabric: "cotton", fit: "regular", size_chart: "men-top", care: "hand-wash", country_of_origin: "IN", hsn: "6201" },
    badge: "bestseller",
  },
  {
    handle: "viral-pattern-jacket",
    categories: ["winterwear", "shirts"],
    collections: ["new-arrivals"],
    colours: ["navy", "grey"],
    sizes: TOPS,
    mrp: 1699,
    price: 850,
    weight: 540,
    title: {
      en: "Trending Pattern Shacket Jacket",
      hi: "ट्रेंडिंग पैटर्न शर्ट-जैकेट",
      mr: "ट्रेंडिंग पॅटर्न शर्ट-जॅकेट",
    },
    description: {
      en: "Statement textured overshirt jacket built for layering over solid white or black tees.",
      hi: "स्टेटमेंट टेक्सचर्ड ओवरशर्ट जैकेट, सॉलिड सफ़ेद या काली टी-शर्ट के ऊपर लेयरिंग के लिए।",
      mr: "स्टेटमेंट टेक्सचर्ड ओव्हरशर्ट जॅकेट, सॉलिड पांढऱ्या किंवा काळ्या टी-शर्टवर लेयरिंगसाठी.",
    },
    material: { en: "Textured Cotton Blend", hi: "टेक्सचर्ड कॉटन ब्लेंड", mr: "टेक्सचर्ड कॉटन ब्लेंड" },
    metadata: { fabric: "cotton", fit: "relaxed", size_chart: "men-top", care: "hand-wash", country_of_origin: "IN", hsn: "6201" },
  },
  {
    handle: "festive-kurta-pajama-set",
    categories: ["ethnic"],
    collections: ["festive"],
    colours: ["white", "maroon", "mustard"],
    sizes: KURTAS,
    mrp: 1099,
    price: 549,
    weight: 400,
    title: {
      en: "Cotton Kurta & Pajama Set",
      hi: "कॉटन कुर्ता और पजामा सेट",
      mr: "कॉटन कुर्ता आणि पायजामा सेट",
    },
    description: {
      en: "Breathable pure cotton kurta paired with a comfortable matching pajama. Ideal for festivals, pujas, and family functions.",
      hi: "हवादार कॉटन कुर्ता और आरामदायक मैचिंग पजामा सेट। त्योहार, पूजा और पारिवारिक समारोह के लिए एकदम सही।",
      mr: "हवेशीर कॉटन कुर्ता आणि आरामदायी मॅचिंग पायजामा सेट. सण, पूजा आणि कौटुंबिक कार्यक्रमांसाठी उत्तम.",
    },
    material: { en: "100% Cotton", hi: "100% कॉटन", mr: "100% कॉटन" },
    metadata: { fabric: "cotton", fit: "regular", size_chart: "men-kurta", care: "hand-wash", country_of_origin: "IN", hsn: "6205" },
    badge: "bestseller",
  },
  {
    handle: "royal-silk-blend-kurta",
    categories: ["ethnic"],
    collections: ["festive"],
    colours: ["royal-blue", "pink"],
    sizes: KURTAS,
    mrp: 1299,
    price: 650,
    weight: 420,
    title: {
      en: "Festive Silk-Blend Kurta Set",
      hi: "फ़ेस्टिव सिल्क-ब्लेंड कुर्ता सेट",
      mr: "फेस्टिव्ह सिल्क-ब्लेंड कुर्ता सेट",
    },
    description: {
      en: "Rich-sheen silk-blend festive kurta set with mandarin collar and neat placket. Crafted for weddings and festive nights.",
      hi: "हल्की चमक वाला सिल्क-ब्लेंड फ़ेस्टिव कुर्ता सेट, मैंडरिन कॉलर के साथ। शादी और त्योहारों के लिए खास।",
      mr: "हलक्या चमकीचा सिल्क-ब्लेंड फेस्टिव्ह कुर्ता सेट, मँडरिन कॉलरसह. लग्न आणि सणांसाठी खास.",
    },
    material: { en: "Cotton Silk Blend", hi: "कॉटन सिल्क ब्लेंड", mr: "कॉटन सिल्क ब्लेंड" },
    metadata: { fabric: "silk", fit: "regular", size_chart: "men-kurta", care: "dry-clean", country_of_origin: "IN", hsn: "6205" },
  },
  {
    handle: "street-fit-combo-pack",
    categories: ["combos", "shirts", "jeans"],
    collections: ["new-arrivals", "combos"],
    colours: ["beige", "black"],
    sizes: TOPS,
    mrp: 1999,
    price: 999,
    weight: 820,
    title: {
      en: "Complete Street Combo: Linen Shirt + Baggy Jeans",
      hi: "कंप्लीट स्ट्रीट कॉम्बो: लिनन शर्ट + बैगी जींस",
      mr: "कम्प्लीट स्ट्रीट कॉम्बो: लिनन शर्ट + बॅगी जीन्स",
    },
    description: {
      en: "Best-value outfit pack combining our Linen Boxy Shirt and Wixxr Baggy Fit Jeans — unlocks FREE Pan-India shipping automatically.",
      hi: "बेस्ट-वैल्यू आउटफ़िट कॉम्बो: लिनन बॉक्सी शर्ट + विक्सर बैगी जींस — पूरे भारत में मुफ़्त डिलीवरी के साथ।",
      mr: "बेस्ट-व्हॅल्यू आउटफिट कॉम्बो: लिनन बॉक्सी शर्ट + विक्सर बॅगी जीन्स — संपूर्ण भारतात मोफत डिलिव्हरीसह.",
    },
    material: { en: "Linen Blend Shirt + Washed Denim", hi: "लिनन ब्लेंड शर्ट + वॉश्ड डेनिम", mr: "लिनन ब्लेंड शर्ट + वॉश्ड डेनिम" },
    metadata: { fabric: "cotton", fit: "relaxed", size_chart: "men-top", care: "machine-cold", country_of_origin: "IN", hsn: "6205" },
    badge: "bestseller",
  },
]
