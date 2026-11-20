import { Company, Product, Order } from "@/types";

export const initialCompanies: Company[] = [
  {
    id: "comp-kanchi-01",
    name: "Kanchipuram Heritage Silk Weavers Co-operative",
    slug: "kanchipuram-heritage",
    tagline: "Preserving 400 years of temple silk weaving traditions",
    description: "An authentic co-operative of 320 master weavers crafting GI-tagged Kanchipuram silk sarees using pure mulberry silk and authentic gold-dipped silver zari. Every purchase directly empowers local artisan families in Tamil Nadu.",
    state: "Tamil Nadu",
    city: "Kanchipuram",
    registeredYear: 1968,
    artisanCount: 320,
    rating: 4.9,
    reviewCount: 428,
    verified: true,
    logo: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Pure Mulberry Silk", "Korvai Interlocking", "Real Silver Zari", "Temple Borders"],
    bankDetails: {
      accountHolderName: "Kanchipuram Heritage Silk Weavers Society",
      bankName: "State Bank of India",
      accountNumber: "309812456789",
      ifsc: "SBIN0000853",
      upiId: "kanchiweavers.herit@sbi",
      merchantCode: "SBIKAN0192",
    },
    contactPhone: "+91 94441 23456",
    contactEmail: "contact@kanchiheritage.org",
    address: "42, Weaver's Colony, Gandhi Road, Kanchipuram - 631501, Tamil Nadu",
  },
  {
    id: "comp-chanderi-02",
    name: "Chanderi Weavers Vikas Samiti",
    slug: "chanderi-weavers",
    tagline: "Lightweight gossamer fabrics touched with royal elegance",
    description: "Centuries-old artisan guild from the historic town of Chanderi, Madhya Pradesh. Renowned for whisper-light cotton-silk drapes, traditional Ashavali motifs, and delicate gold borders favoured by royal dynasties.",
    state: "Madhya Pradesh",
    city: "Chanderi",
    registeredYear: 1984,
    artisanCount: 185,
    rating: 4.8,
    reviewCount: 290,
    verified: true,
    logo: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Gossamer Cotton-Silk", "Ashavali Borders", "Booti Weaving", "Chanderi Tissue"],
    bankDetails: {
      accountHolderName: "Chanderi Weavers Vikas Samiti",
      bankName: "Punjab National Bank",
      accountNumber: "1845002100049213",
      ifsc: "PUNB0184500",
      upiId: "chanderisociety@pnb",
      merchantCode: "PNBCHAN4819",
    },
    contactPhone: "+91 98263 78120",
    contactEmail: "samiti@chanderiweavers.org",
    address: "12, Raja Rani Mahal Marg, Chanderi - 473446, Ashoknagar, Madhya Pradesh",
  },
  {
    id: "comp-pocham-03",
    name: "Pochampally Ikat Handloom Producers Collective",
    slug: "pochampally-ikat",
    tagline: "Precision geometric poetry in dye and warp",
    description: "Hailing from Telangana's UNESCO-recognized Bhoodan Pochampally village, our collective specializes in intricate Double Ikat (Pagdu Bandhu) where warp and weft are tie-dyed before weaving into mesmerizing geometric patterns.",
    state: "Telangana",
    city: "Bhoodan Pochampally",
    registeredYear: 1992,
    artisanCount: 240,
    rating: 4.9,
    reviewCount: 345,
    verified: true,
    logo: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Double Ikat", "Pagdu Bandhu", "Natural Vegetable Dyes", "Pure Silk & Mercerized Cotton"],
    bankDetails: {
      accountHolderName: "Pochampally Handloom Weavers Producer Co",
      bankName: "Canara Bank",
      accountNumber: "0421101098765",
      ifsc: "CNRB0000421",
      upiId: "pochampallyikat@canarabank",
      merchantCode: "CNRBPOCH823",
    },
    contactPhone: "+91 94901 88321",
    contactEmail: "craft@pochampallycollective.in",
    address: "Society Complex, Main Weavers Street, Bhoodan Pochampally - 508284, Telangana",
  },
  {
    id: "comp-kashmir-04",
    name: "Kashmir Pashmina & Kani Artisan Guild",
    slug: "kashmir-pashmina",
    tagline: "Finest Changthangi cashmere woven with needlepoint perfection",
    description: "Custodians of the GI-certified Kashmiri Pashmina and intricate Kani weave. Our master craftspeople spin Changthangi goat wool by hand on traditional yinder wheels and weave on centuries-old wooden looms.",
    state: "Jammu & Kashmir",
    city: "Srinagar",
    registeredYear: 1976,
    artisanCount: 160,
    rating: 5.0,
    reviewCount: 512,
    verified: true,
    logo: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
    specialties: ["GI Pashmina", "Kani Needle Weave", "Sozni Hand Embroidery", "Ring Shawls"],
    bankDetails: {
      accountHolderName: "Kashmir Artisans Pashmina Trust",
      bankName: "Jammu & Kashmir Bank",
      accountNumber: "0012040100087612",
      ifsc: "JAKA0LALCHK",
      upiId: "kashmirpashmina@jkb",
      merchantCode: "JKBKASH5901",
    },
    contactPhone: "+91 94190 45678",
    contactEmail: "trust@kashmirpashmina.org",
    address: "Old Craft Quarter, Near Jamia Masjid, Downtown Srinagar - 190002, Jammu & Kashmir",
  },
  {
    id: "comp-sambal-05",
    name: "Sambalpuri Bastralaya Handloom Cooperative",
    slug: "sambalpuri-bastralaya",
    tagline: "Vibrant Odisha Bandha tie-and-dye weaving legacy",
    description: "One of the largest handloom cooperatives in Eastern India. Known worldwide for Sambalpuri Bandha textiles incorporating cultural motifs like conch shells, wheels, and floral spirals woven in lustrous mulberry silk and combed cotton.",
    state: "Odisha",
    city: "Bargarh",
    registeredYear: 1954,
    artisanCount: 450,
    rating: 4.8,
    reviewCount: 388,
    verified: true,
    logo: "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Bandha Tie & Dye", "Pasapalli Checkers", "Shankha-Chakra Motifs", "Pure Tussar Silk"],
    bankDetails: {
      accountHolderName: "Sambalpuri Bastralaya Co-op Society",
      bankName: "UCO Bank",
      accountNumber: "01420210003418",
      ifsc: "UCBA0000142",
      upiId: "sambalpuribastralaya@uco",
      merchantCode: "UCOSAMB3290",
    },
    contactPhone: "+91 94370 12890",
    contactEmail: "info@sambalpuribastralaya.coop",
    address: "Weavers Bhawan, Main Road, Bargarh - 768028, Odisha",
  }
];

export const initialProducts: Product[] = [
  {
    id: "prod-kanchi-01",
    companyId: "comp-kanchi-01",
    companyName: "Kanchipuram Heritage Silk Weavers Co-operative",
    companyUpiId: "kanchiweavers.herit@sbi",
    companyBankName: "State Bank of India (Kanchipuram)",
    title: "Bridal Crimson Crimson Kanchipuram Pure Silk Saree with Real Zari",
    category: "saree",
    subCategory: "Kanchipuram Silk",
    price: 18500,
    originalPrice: 24000,
    discountPercentage: 23,
    stock: 6,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An auspicious crimson red Kanchipuram silk saree with authentic Korvai border woven in rich peacock green. Features heavy pure silver dipped golden zari pallu with traditional Mayil (peacock) and Rudraksha motifs. Handwoven over 24 painstaking days by master weaver R. Krishnamoorthy.",
    weaveDetails: {
      fabric: "100% Pure Mulberry Silk (Silk Mark Certified)",
      loomType: "Traditional Pit Loom with Three-Shuttle Korvai",
      craftTimeDays: 24,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Master Weaver R. Krishnamoorthy & Family",
      zariType: "Pure Silver Gold-dipped (Tested Zari)"
    },
    dimensions: "6.2 meters (including 80cm blouse piece)",
    washCare: "Dry Clean Only. Wrap in pure unbleached cotton muslin cloth.",
    featured: true,
    createdAt: "2026-10-15T10:00:00Z"
  },
  {
    id: "prod-kanchi-02",
    companyId: "comp-kanchi-01",
    companyName: "Kanchipuram Heritage Silk Weavers Co-operative",
    companyUpiId: "kanchiweavers.herit@sbi",
    companyBankName: "State Bank of India (Kanchipuram)",
    title: "Royal Peacock Blue & Magenta Temple Border Kanchipuram Saree",
    category: "saree",
    subCategory: "Kanchipuram Silk",
    price: 15200,
    originalPrice: 19500,
    discountPercentage: 22,
    stock: 9,
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Draped in majestic elegance, this saree boasts an intense peacock blue body adorned with micro floral buttas, contrasted by a magnificent magenta temple spire border woven using the ancient Korvai technique.",
    weaveDetails: {
      fabric: "Pure Mulberry Silk with Silk Mark",
      loomType: "Pit Loom",
      craftTimeDays: 18,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "S. Murugesan",
      zariType: "High-grade Silver-Gilt Zari"
    },
    dimensions: "6.25 meters (includes blouse)",
    washCare: "Dry Clean Only",
    featured: true,
    createdAt: "2026-10-20T12:00:00Z"
  },
  {
    id: "prod-chanderi-01",
    companyId: "comp-chanderi-02",
    companyName: "Chanderi Weavers Vikas Samiti",
    companyUpiId: "chanderisociety@pnb",
    companyBankName: "Punjab National Bank (Chanderi)",
    title: "Pastel Rose Chanderi Silk Cotton Saree with Gold Ashavali Border",
    category: "saree",
    subCategory: "Chanderi Silk Cotton",
    price: 7800,
    originalPrice: 9900,
    discountPercentage: 21,
    stock: 12,
    images: [
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Exquisite dusty rose Chanderi saree woven with a delicate blend of mulberry silk warp and superfine cotton weft, yielding its signature translucent sheen. Features handwoven golden Ashavali floral meenakari border.",
    weaveDetails: {
      fabric: "Pure Chanderi Silk Cotton (70% Silk, 30% Fine Mercerized Cotton)",
      loomType: "Throw-Shuttle Frame Loom",
      craftTimeDays: 12,
      originState: "Madhya Pradesh",
      giCertified: true,
      artisanName: "Kallu Mohammad Ansari",
      zariType: "Fine Zari Thread"
    },
    dimensions: "6.3 meters with attached running blouse piece",
    washCare: "Gentle Dry Clean",
    featured: true,
    createdAt: "2026-10-18T09:30:00Z"
  },
  {
    id: "prod-chanderi-02",
    companyId: "comp-chanderi-02",
    companyName: "Chanderi Weavers Vikas Samiti",
    companyUpiId: "chanderisociety@pnb",
    companyBankName: "Punjab National Bank (Chanderi)",
    title: "Ivory & Golden Tissue Chanderi Handwoven Dupatta with Zari Jaal",
    category: "dupatta",
    subCategory: "Chanderi Dupatta",
    price: 3600,
    originalPrice: 4800,
    discountPercentage: 25,
    stock: 15,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A ceremonial ivory dupatta woven in royal Chanderi tissue with intricate golden vines and tassel finishes. Lends an instant touch of regal grace to any ethnic ensemble.",
    weaveDetails: {
      fabric: "Chanderi Tissue Silk with Zari",
      loomType: "Traditional Handloom",
      craftTimeDays: 7,
      originState: "Madhya Pradesh",
      giCertified: true,
      artisanName: "Zarina Bano & Team",
      zariType: "Tissue Gold Lurex Zari"
    },
    dimensions: "2.5 meters length x 36 inches width",
    washCare: "Dry Clean Only",
    featured: false,
    createdAt: "2026-10-25T14:15:00Z"
  },
  {
    id: "prod-pocham-01",
    companyId: "comp-pocham-03",
    companyName: "Pochampally Ikat Handloom Producers Collective",
    companyUpiId: "pochampallyikat@canarabank",
    companyBankName: "Canara Bank (Pochampally)",
    title: "Double Ikat Pochampally Pure Silk Saree in Midnight Navy & Crimson",
    category: "saree",
    subCategory: "Pochampally Double Ikat",
    price: 12400,
    originalPrice: 16000,
    discountPercentage: 22,
    stock: 8,
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Famous for its mathematical tie-and-dye precision, this Double Ikat Pochampally silk saree features razor-sharp geometric chevron and rhombus motifs. Dyed using natural indigo and madder root extracts.",
    weaveDetails: {
      fabric: "Pure Silk (Silk Mark)",
      loomType: "Fly Shuttle Frame Loom with Warp & Weft Tying",
      craftTimeDays: 16,
      originState: "Telangana",
      giCertified: true,
      artisanName: "N. Mallesham (National Merit Awardee)",
    },
    dimensions: "6.2 meters with matching ikat blouse",
    washCare: "Dry Clean recommended to preserve natural indigo",
    featured: true,
    createdAt: "2026-10-10T08:00:00Z"
  },
  {
    id: "prod-pocham-02",
    companyId: "comp-pocham-03",
    companyName: "Pochampally Ikat Handloom Producers Collective",
    companyUpiId: "pochampallyikat@canarabank",
    companyBankName: "Canara Bank (Pochampally)",
    title: "Artisan Handwoven Pochampally Cotton Men's Kurta Fabric",
    category: "kurta",
    subCategory: "Men's Ikat Weave",
    price: 2450,
    originalPrice: 3200,
    discountPercentage: 23,
    stock: 20,
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Breathable 100% combed cotton handwoven kurta fabric in striking deep ocean blue with subtle white diamond ikat accents. Softens beautifully with each wash.",
    weaveDetails: {
      fabric: "100% Combed Handloom Cotton",
      loomType: "Pit Loom",
      craftTimeDays: 5,
      originState: "Telangana",
      giCertified: true,
      artisanName: "P. Venkataiah",
    },
    dimensions: "2.75 meters length x 44 inches width",
    washCare: "Gentle Hand Wash in cold water with mild detergent",
    featured: false,
    createdAt: "2026-10-28T11:00:00Z"
  },
  {
    id: "prod-kashmir-01",
    companyId: "comp-kashmir-04",
    companyName: "Kashmir Pashmina & Kani Artisan Guild",
    companyUpiId: "kashmirpashmina@jkb",
    companyBankName: "Jammu & Kashmir Bank (Srinagar)",
    title: "GI-Certified Pure Cashmere Handwoven Pashmina Shawl with Sozni Needlework",
    category: "shawl",
    subCategory: "Kashmiri Pashmina",
    price: 26500,
    originalPrice: 34000,
    discountPercentage: 22,
    stock: 4,
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Spun from raw cashmere wool harvested from nomadic goats of Ladakh's Changthang plateau at 14,000 feet. Woven on traditional Kashmiri looms and hand-embroidered with minute Sozni needlework taking over 4 months of dedicated craft.",
    weaveDetails: {
      fabric: "100% Authentic Ladakhi Pashmina Cashmere (Under 15 microns)",
      loomType: "Traditional Wooden Kashmiri Loom",
      craftTimeDays: 120,
      originState: "Jammu & Kashmir",
      giCertified: true,
      artisanName: "Ustad Ghulam Rasool Mir & Sozni Master",
    },
    dimensions: "200 cm x 100 cm (Full Size Wrap)",
    washCare: "Professional Dry Clean Only",
    featured: true,
    createdAt: "2026-09-30T10:00:00Z"
  },
  {
    id: "prod-sambal-01",
    companyId: "comp-sambal-05",
    companyName: "Sambalpuri Bastralaya Handloom Cooperative",
    companyUpiId: "sambalpuribastralaya@uco",
    companyBankName: "UCO Bank (Bargarh)",
    title: "Traditional Sambalpuri Pasapalli Pure Silk Saree in Crimson & Jet Black",
    category: "saree",
    subCategory: "Sambalpuri Silk",
    price: 11800,
    originalPrice: 14500,
    discountPercentage: 18,
    stock: 7,
    images: [
      "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The famed Pasapalli design inspired by the ancient game of dice played by royalty in the Mahabharata. Deep red and jet black checkerboard pattern hand-tied and dyed with auspicious conch and chakra motifs on the pallu.",
    weaveDetails: {
      fabric: "Pure Mulberry Tussar Blend Silk",
      loomType: "Odisha Pit Loom with Bandha Technique",
      craftTimeDays: 19,
      originState: "Odisha",
      giCertified: true,
      artisanName: "Bhagaban Meher & Weaving Group",
    },
    dimensions: "5.5 meters saree + 80 cm blouse piece",
    washCare: "Dry Clean Only",
    featured: true,
    createdAt: "2026-10-12T15:00:00Z"
  }
];

export const initialOrders: Order[] = [
  {
    id: "ORD-2026-8942",
    createdAt: "2026-11-18T14:32:00Z",
    customer: {
      name: "Priya Sundaram",
      email: "priya.sundaram@example.com",
      phone: "+91 98409 87654",
      address: "Flat 4B, Shanthi Vihar, TTK Road, Alwarpet",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600018"
    },
    items: [
      {
        productId: "prod-kanchi-01",
        title: "Bridal Crimson Crimson Kanchipuram Pure Silk Saree with Real Zari",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
        price: 18500,
        quantity: 1,
        companyId: "comp-kanchi-01",
        companyName: "Kanchipuram Heritage Silk Weavers Co-operative",
        companyUpiId: "kanchiweavers.herit@sbi",
        companyBankName: "State Bank of India (Kanchipuram)"
      }
    ],
    companyId: "comp-kanchi-01",
    companyName: "Kanchipuram Heritage Silk Weavers Co-operative",
    totalAmount: 18500,
    payment: {
      method: "UPI",
      upiId: "kanchiweavers.herit@sbi",
      recipientName: "Kanchipuram Heritage Silk Weavers Society",
      recipientBank: "State Bank of India (A/C: ...6789)",
      status: "VERIFIED",
      transactionRef: "UPI/332145981290/Paytm",
      paidAt: "2026-11-18T14:35:12Z",
      upiDeepLink: "upi://pay?pa=kanchiweavers.herit@sbi&pn=Kanchipuram%20Heritage&am=18500&cu=INR&tr=ORD-2026-8942"
    },
    status: "IN_TRANSIT",
    shipping: {
      carrier: "India Post Speed Post",
      trackingNumber: "EM942081543IN",
      trackingUrl: "https://www.indiapost.gov.in/_layouts/15/dpt.cept.tracking/trackconsignment.aspx",
      estimatedDeliveryDate: "2026-11-22",
      dispatchedDate: "2026-11-19T10:00:00Z"
    },
    timeline: [
      {
        status: "PAYMENT_CONFIRMED",
        title: "Direct UPI Payment Credited",
        description: "Payment of ₹18,500 successfully deposited directly into Kanchipuram Heritage Weavers SBI Account (UTR: UPI/332145981290).",
        location: "SBI Kanchipuram Main Branch",
        timestamp: "2026-11-18 14:35",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Handloom Quality Inspection & Silk Mark Verification",
        description: "Master Weaver inspected zari density, warp integrity, and attached Silk Mark & GI tag certification. Saree wrapped in handloom muslin sleeve.",
        location: "Kanchipuram Weaving Centre, Tamil Nadu",
        timestamp: "2026-11-19 08:30",
        completed: true
      },
      {
        status: "DISPATCHED",
        title: "Dispatched via India Post Speed Post",
        description: "Consignment handed over to postal carrier. Consignment No: EM942081543IN.",
        location: "Kanchipuram Head Post Office",
        timestamp: "2026-11-19 11:15",
        completed: true
      },
      {
        status: "IN_TRANSIT",
        title: "In Transit - Reached Chennai Sorting Hub",
        description: "Package received at National Sorting Hub, St. Thomas Mount, Chennai. Under sorting for local delivery.",
        location: "NSH Chennai Hub, Tamil Nadu",
        timestamp: "2026-11-20 07:45",
        completed: true
      },
      {
        status: "OUT_FOR_DELIVERY",
        title: "Out for Delivery",
        description: "Package will be dispatched with postman for delivery to Alwarpet.",
        location: "Alwarpet Sub-PO, Chennai",
        timestamp: "Expected Nov 22",
        completed: false
      },
      {
        status: "DELIVERED",
        title: "Delivered to Customer",
        description: "Delivery with OTP verification at doorstep.",
        location: "Customer Address",
        timestamp: "Expected Nov 22",
        completed: false
      }
    ]
  },
  {
    id: "ORD-2026-5510",
    createdAt: "2026-11-17T09:15:00Z",
    customer: {
      name: "Ananya Sharma",
      email: "ananya.s@example.com",
      phone: "+91 98112 34567",
      address: "B-204, Green Glen Layout, Bellandur",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560103"
    },
    items: [
      {
        productId: "prod-chanderi-01",
        title: "Pastel Rose Chanderi Silk Cotton Saree with Gold Ashavali Border",
        image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80",
        price: 7800,
        quantity: 1,
        companyId: "comp-chanderi-02",
        companyName: "Chanderi Weavers Vikas Samiti",
        companyUpiId: "chanderisociety@pnb",
        companyBankName: "Punjab National Bank (Chanderi)"
      }
    ],
    companyId: "comp-chanderi-02",
    companyName: "Chanderi Weavers Vikas Samiti",
    totalAmount: 7800,
    payment: {
      method: "UPI",
      upiId: "chanderisociety@pnb",
      recipientName: "Chanderi Weavers Vikas Samiti",
      recipientBank: "Punjab National Bank (A/C: ...4213)",
      status: "VERIFIED",
      transactionRef: "UPI/239108420199/GPay",
      paidAt: "2026-11-17T09:17:40Z",
      upiDeepLink: "upi://pay?pa=chanderisociety@pnb&pn=Chanderi%20Weavers&am=7800&cu=INR&tr=ORD-2026-5510"
    },
    status: "OUT_FOR_DELIVERY",
    shipping: {
      carrier: "BlueDart Express",
      trackingNumber: "BD490218940IN",
      trackingUrl: "https://www.bluedart.com/tracking",
      estimatedDeliveryDate: "2026-11-20",
      dispatchedDate: "2026-11-18T11:00:00Z"
    },
    timeline: [
      {
        status: "PAYMENT_CONFIRMED",
        title: "Payment Credited via UPI",
        description: "Amount ₹7,800 credited directly to Chanderi Samiti PNB account (Ref: UPI/239108420199).",
        location: "PNB Chanderi Branch",
        timestamp: "2026-11-17 09:17",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Fabric Quality & Finishing",
        description: "Handloom fabric ironed, tasseled, and packed in eco-friendly cotton envelope.",
        location: "Chanderi Weaving Samiti, MP",
        timestamp: "2026-11-17 16:30",
        completed: true
      },
      {
        status: "DISPATCHED",
        title: "Dispatched via BlueDart Express",
        description: "Air Cargo booked under AWB: BD490218940IN.",
        location: "Gwalior Transit Hub",
        timestamp: "2026-11-18 11:00",
        completed: true
      },
      {
        status: "IN_TRANSIT",
        title: "Arrived at Bengaluru Airport Hub",
        description: "Processed through Bengaluru Domestic Cargo Hub and forwarded to Bellandur delivery facility.",
        location: "Bengaluru Hub",
        timestamp: "2026-11-19 22:10",
        completed: true
      },
      {
        status: "OUT_FOR_DELIVERY",
        title: "Out for Delivery Today",
        description: "Courier executive (Rajesh Kumar - +91 99002 11223) has left the facility for delivery.",
        location: "Bellandur Delivery Facility, Bengaluru",
        timestamp: "2026-11-20 09:15",
        completed: true
      },
      {
        status: "DELIVERED",
        title: "Delivered",
        description: "Pending delivery confirmation.",
        location: "Bellandur, Bengaluru",
        timestamp: "Today by 2:00 PM",
        completed: false
      }
    ]
  }
];
