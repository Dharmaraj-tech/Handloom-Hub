import { Company, Product, Order } from "@/types";

export const initialCompanies: Company[] = [
  {
    id: "comp-kaveri-weavers",
    name: "Kaveri Handloom Weavers Society",
    slug: "kaveri-weavers",
    tagline: "Primary Intermediate Distributor & Handloom Manufacturer",
    description: "Kaveri Handloom Weavers Society is our flagship textile house and central intermediate trading hub, specializing in premium grade 100% cotton bedsheets, high-absorption terry towels, and handwoven floor mats sourced with direct artisan partnerships.",
    state: "Tamil Nadu",
    city: "Karur",
    registeredYear: 2011,
    artisanCount: 140,
    rating: 4.9,
    reviewCount: 520,
    verified: true,
    logo: "/logo.jpg",
    bannerImage: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80",
    specialties: ["100% Pure Cotton Bedsheets", "600 GSM Terry Towels", "Chenille Floor Mats"],
    bankDetails: {
      accountHolderName: "Kaveri Handloom Weavers Society",
      bankName: "State Bank of India",
      accountNumber: "389104820194",
      ifsc: "SBIN0001248",
      upiId: "kaveriweavers@sbi",
      merchantCode: "SBIKAV9210",
    },
    contactPhone: "+91 94432 10987",
    contactEmail: "orders@kaveriweavers.org",
    address: "24, Textile Commercial Complex, Kovai Road, Karur - 639002, Tamil Nadu",
  },
  {
    id: "comp-mayil-textiles",
    name: "Mayil Weavers Cooperative",
    slug: "mayil-textiles",
    tagline: "Master Jacquard Weaves & Woven Floor Furnishings",
    description: "Renowned handloom textile cooperative based in Salem textile cluster. Mayil Weavers Cooperative is celebrated for its durable double bedsheets with traditional jacquard borders, yarn-dyed striped towels, and thick braided jute-cotton floor mats.",
    state: "Tamil Nadu",
    city: "Salem",
    registeredYear: 2015,
    artisanCount: 95,
    rating: 4.8,
    reviewCount: 310,
    verified: true,
    logo: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Jacquard Bedsheets", "Yarn-Dyed Towels", "Braided Floor Mats"],
    bankDetails: {
      accountHolderName: "Mayil Weavers Cooperative Society",
      bankName: "HDFC Bank",
      accountNumber: "50200084120934",
      ifsc: "HDFC0000412",
      upiId: "mayilweavers@hdfcbank",
      merchantCode: "HDFCMAY8192",
    },
    contactPhone: "+91 98421 55432",
    contactEmail: "contact@mayilweavers.org",
    address: "18, Weavers Nagar, Omalur Main Road, Salem - 636004, Tamil Nadu",
  },
  {
    id: "comp-deccan-handloom",
    name: "Deccan Handloom Producers",
    slug: "deccan-handloom",
    tagline: "Fine Sateen Linens & Quick-Dry Waffle Towels",
    description: "Established textile cooperative delivering premium home textiles. Produces 300 Thread Count sateen stripe bedsheets, ultra-light honeycomb waffle towels, and plush tufted anti-skid floor mats.",
    state: "Maharashtra",
    city: "Solapur",
    registeredYear: 2017,
    artisanCount: 80,
    rating: 4.8,
    reviewCount: 245,
    verified: true,
    logo: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    specialties: ["300 TC Bedsheets", "Honeycomb Waffle Towels", "Tufted Bath Mats"],
    bankDetails: {
      accountHolderName: "Deccan Handloom Producers Collective",
      bankName: "ICICI Bank",
      accountNumber: "024805004192",
      ifsc: "ICIC0000248",
      upiId: "deccanhandloom@icicibank",
      merchantCode: "ICICIDEC3391",
    },
    contactPhone: "+91 97654 32109",
    contactEmail: "sales@deccanhandloom.org",
    address: "Plot 104, MIDC Textile Zone, Akkalkot Road, Solapur - 413006, Maharashtra",
  },
  {
    id: "comp-vedic-crafts",
    name: "Vedic Crafts Artisan Guild",
    slug: "vedic-crafts",
    tagline: "Export Quality Terry Towels & Heavy Duty Mats",
    description: "Export-oriented textile guild and intermediate supplier. Specialists in heavy GSM plush hospitality towels, traditional Indian block-printed bedsheets, and high-density microfiber floor runners.",
    state: "Haryana",
    city: "Panipat",
    registeredYear: 2014,
    artisanCount: 110,
    rating: 4.9,
    reviewCount: 412,
    verified: true,
    logo: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Hotel Heavy Towels", "Dabu Print Bedsheets", "High-Density Floor Runners"],
    bankDetails: {
      accountHolderName: "Vedic Crafts Artisan Guild",
      bankName: "Canara Bank",
      accountNumber: "1140101039821",
      ifsc: "CNRB0001140",
      upiId: "vediccrafts@canarabank",
      merchantCode: "CNRBVED7421",
    },
    contactPhone: "+91 98120 44321",
    contactEmail: "info@vediccrafts.org",
    address: "52, Industrial Area, Sector 25, Panipat - 132103, Haryana",
  }
];

export const initialProducts: Product[] = [
  // --- BEDSHEETS ---
  {
    id: "prod-bedsheet-01",
    companyId: "comp-kaveri-weavers",
    companyName: "Kaveri Handloom Weavers Society",
    companyUpiId: "kaveriweavers@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "100% Pure Cotton King Size Bedsheet with 2 Pillow Covers",
    category: "Bedsheet",
    subCategory: "King Size Double Bedsheet",
    price: 1299,
    originalPrice: 1899,
    discountPercentage: 32,
    stock: 24,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Premium breathable 100% combed cotton double bedsheet crafted with authentic handloom weave and fast reactive dyes that maintain rich vibrancy after repeated washing.",
    weaveDetails: {
      fabric: "100% Pure Combed Cotton (220 TC)",
      loomType: "Handloom / Auto-Loom Weave",
      craftTimeDays: 4,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Karur Handloom Weavers Unit",
    },
    dimensions: "108 x 108 inches (King Size) + 2 Pillow Covers (18 x 27 inches)",
    washCare: "Machine wash cold with like colors. Tumble dry gentle.",
    featured: true,
    createdAt: "2026-11-10T10:00:00Z"
  },
  {
    id: "prod-bedsheet-02",
    companyId: "comp-mayil-textiles",
    companyName: "Mayil Weavers Cooperative",
    companyUpiId: "mayilweavers@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "Heavy Jacquard Glace Cotton Double Bedsheet",
    category: "Bedsheet",
    subCategory: "Jacquard Double Bedsheet",
    price: 1450,
    originalPrice: 1999,
    discountPercentage: 27,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Heavy-duty jacquard woven bedsheet with elegant geometric self-weave patterns. Wrinkle-resistant and tailored for all-season everyday luxury.",
    weaveDetails: {
      fabric: "Glace Cotton & Mercerized Yarn Blend",
      loomType: "Jacquard Powerloom",
      craftTimeDays: 5,
      originState: "Tamil Nadu",
      giCertified: false,
      artisanName: "Salem Master Weavers Division",
    },
    dimensions: "90 x 100 inches (Queen/Double) + 2 Pillow Covers",
    washCare: "Normal wash, do not bleach.",
    featured: true,
    createdAt: "2026-11-12T11:00:00Z"
  },
  {
    id: "prod-bedsheet-03",
    companyId: "comp-deccan-handloom",
    companyName: "Deccan Handloom Producers",
    companyUpiId: "deccanhandloom@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "300 TC Luxury Sateen Stripe Bedsheet Set",
    category: "Bedsheet",
    subCategory: "Hotel Collection Stripe Bedsheet",
    price: 1699,
    originalPrice: 2499,
    discountPercentage: 32,
    stock: 15,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Hotel 5-star standard sateen weave bedsheet with clean vertical satin stripes. Extra soft handfeel, crisp hotel aesthetic, and durable selvages.",
    weaveDetails: {
      fabric: "300 Thread Count Long-Staple Cotton",
      loomType: "High Precision Shuttleless Loom",
      craftTimeDays: 3,
      originState: "Maharashtra",
      giCertified: false,
      artisanName: "Solapur Weaving Unit",
    },
    dimensions: "100 x 108 inches with 2 Queen Pillowcases",
    washCare: "Warm machine wash, iron on cotton setting.",
    featured: true,
    createdAt: "2026-11-14T09:30:00Z"
  },
  {
    id: "prod-bedsheet-04",
    companyId: "comp-vedic-crafts",
    companyName: "Vedic Crafts Artisan Guild",
    companyUpiId: "vediccrafts@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "Traditional Hand-Woven Indigo Dabu Print Double Bedsheet",
    category: "Bedsheet",
    subCategory: "Ethnic Handloom Bedsheet",
    price: 1199,
    originalPrice: 1650,
    discountPercentage: 27,
    stock: 20,
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentic mud-resist Dabu block pattern printed on durable handloom cotton. Breathable, sweat-absorbent, and brings rustic elegance to the bedroom.",
    weaveDetails: {
      fabric: "100% Coarse Weave Handloom Cotton",
      loomType: "Traditional Handloom",
      craftTimeDays: 7,
      originState: "Haryana",
      giCertified: true,
      artisanName: "Master Block-Print Guild",
    },
    dimensions: "90 x 100 inches (Double Bed)",
    washCare: "Gentle cold wash for natural dyes.",
    featured: false,
    createdAt: "2026-11-15T12:00:00Z"
  },

  // --- TOWELS ---
  {
    id: "prod-towel-01",
    companyId: "comp-kaveri-weavers",
    companyName: "Kaveri Handloom Weavers Society",
    companyUpiId: "kaveriweavers@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "600 GSM Ultra Soft Terry Bath Towels (Pack of 2)",
    category: "Towels",
    subCategory: "Heavy Terry Bath Towel",
    price: 799,
    originalPrice: 1199,
    discountPercentage: 33,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Plush, heavy absorption combed cotton bath towels featuring double-stitched hemmed borders. Soft on sensitive skin and ultra-durable.",
    weaveDetails: {
      fabric: "100% Ring Spun Combed Terry Cotton (600 GSM)",
      loomType: "Terry Shuttle Loom",
      craftTimeDays: 2,
      originState: "Tamil Nadu",
      giCertified: false,
      artisanName: "Karur Terry Division",
    },
    dimensions: "75 x 150 cm (Standard Large)",
    washCare: "Machine wash warm with mild detergent. Avoid fabric softeners.",
    featured: true,
    createdAt: "2026-11-11T08:00:00Z"
  },
  {
    id: "prod-towel-02",
    companyId: "comp-deccan-handloom",
    companyName: "Deccan Handloom Producers",
    companyUpiId: "deccanhandloom@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "Quick-Dry Honeycomb Waffle Weave Bath Towel",
    category: "Towels",
    subCategory: "Waffle Texture Bath Towel",
    price: 549,
    originalPrice: 799,
    discountPercentage: 31,
    stock: 40,
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Lightweight, space-saving honeycomb waffle bath towel crafted from pure breathable cotton. Dries 40% faster than conventional terry loops.",
    weaveDetails: {
      fabric: "100% Pure Organic Waffle Cotton (380 GSM)",
      loomType: "Dobby Loom",
      craftTimeDays: 2,
      originState: "Maharashtra",
      giCertified: false,
      artisanName: "Solapur Craft Weavers",
    },
    dimensions: "70 x 140 cm",
    washCare: "Quick dry cycle or line dry. Gets softer after every wash.",
    featured: false,
    createdAt: "2026-11-13T10:00:00Z"
  },
  {
    id: "prod-towel-03",
    companyId: "comp-vedic-crafts",
    companyName: "Vedic Crafts Artisan Guild",
    companyUpiId: "vediccrafts@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "Super Absorbent 700 GSM Hotel Collection Bath Sheet",
    category: "Towels",
    subCategory: "Jumbo Luxury Bath Sheet",
    price: 999,
    originalPrice: 1499,
    discountPercentage: 33,
    stock: 18,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Luxury hospitality extra-large bath sheet with deep pile terry yarn. Cloud-like fluffiness and maximum moisture retention for spa-grade comfort.",
    weaveDetails: {
      fabric: "Zero-Twist 100% Cotton Loops (700 GSM)",
      loomType: "Precision Air-Jet Weave",
      craftTimeDays: 3,
      originState: "Haryana",
      giCertified: false,
      artisanName: "Panipat Terry Loom Division",
    },
    dimensions: "90 x 180 cm (Extra Large Bath Sheet)",
    washCare: "Wash separately before first use.",
    featured: true,
    createdAt: "2026-11-14T11:00:00Z"
  },
  {
    id: "prod-towel-04",
    companyId: "comp-mayil-textiles",
    companyName: "Mayil Weavers Cooperative",
    companyUpiId: "mayilweavers@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "Handloom Yarn-Dyed Striped Cotton Bath Towel (Set of 2)",
    category: "Towels",
    subCategory: "Heritage Striped Towel",
    price: 649,
    originalPrice: 899,
    discountPercentage: 28,
    stock: 28,
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Traditional yarn-dyed daily use bath towels woven with combed twist cotton. Textured weave offers gentle skin exfoliation and natural breathability.",
    weaveDetails: {
      fabric: "100% Coarse Weave Cotton (450 GSM)",
      loomType: "Handloom Frame Weave",
      craftTimeDays: 4,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Salem Handloom Weavers Unit",
    },
    dimensions: "75 x 145 cm",
    washCare: "Colorfast. Machine wash cold.",
    featured: false,
    createdAt: "2026-11-16T14:00:00Z"
  },

  // --- FLOOR MATS ---
  {
    id: "prod-mat-01",
    companyId: "comp-kaveri-weavers",
    companyName: "Kaveri Handloom Weavers Society",
    companyUpiId: "kaveriweavers@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "Non-Slip Cotton Chenille Thick Floor Mat (Set of 2)",
    category: "Floor mat",
    subCategory: "Chenille Bath & Door Mat",
    price: 499,
    originalPrice: 799,
    discountPercentage: 38,
    stock: 45,
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "High-density micro-chenille yarns tufted for cloud-soft cushioning underfoot. Includes high-durability latex spray anti-skid bottom backing.",
    weaveDetails: {
      fabric: "Pure Micro-Chenille Cotton + TPR Non-Slip Backing",
      loomType: "Tufted Handloom",
      craftTimeDays: 1,
      originState: "Tamil Nadu",
      giCertified: false,
      artisanName: "Karur Furnishings Unit",
    },
    dimensions: "40 x 60 cm (Set of 2 Pieces)",
    washCare: "Machine wash cold gentle cycle. Do not iron backing.",
    featured: true,
    createdAt: "2026-11-12T13:00:00Z"
  },
  {
    id: "prod-mat-02",
    companyId: "comp-mayil-textiles",
    companyName: "Mayil Weavers Cooperative",
    companyUpiId: "mayilweavers@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "Heavy Handloom Braided Jute & Cotton Floor Mat",
    category: "Floor mat",
    subCategory: "Reversible Braided Oval Mat",
    price: 699,
    originalPrice: 999,
    discountPercentage: 30,
    stock: 22,
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Eco-friendly hand-braided mat blending natural raw jute with recycled handloom cotton yarns. Reversible, robust, and ideal for heavy entryway traffic.",
    weaveDetails: {
      fabric: "70% Golden Jute Fiber + 30% Cotton Weft",
      loomType: "Hand-Braided Floor Craft",
      craftTimeDays: 3,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Heritage Artisan Collective",
    },
    dimensions: "50 x 80 cm (Oval)",
    washCare: "Spot clean or vacuum. Shake outdoors.",
    featured: true,
    createdAt: "2026-11-13T15:00:00Z"
  },
  {
    id: "prod-mat-03",
    companyId: "comp-vedic-crafts",
    companyName: "Vedic Crafts Artisan Guild",
    companyUpiId: "vediccrafts@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "High-Density Microfiber Living Room Floor Runner Mat",
    category: "Floor mat",
    subCategory: "Long Bedside & Kitchen Runner",
    price: 899,
    originalPrice: 1299,
    discountPercentage: 31,
    stock: 25,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultra-absorbent high-pile floor runner tailored for corridors, kitchens, and bedside walkways. Anti-fade, dust trapping, and machine washable.",
    weaveDetails: {
      fabric: "Fine Microfiber Shag with Anti-Skid Rubber Bottom",
      loomType: "Mechanical Tuft Loom",
      craftTimeDays: 2,
      originState: "Haryana",
      giCertified: false,
      artisanName: "Panipat Floor Rug Division",
    },
    dimensions: "50 x 140 cm (Long Runner)",
    washCare: "Machine wash cold, dry flat in shade.",
    featured: false,
    createdAt: "2026-11-15T16:00:00Z"
  },
  {
    id: "prod-mat-04",
    companyId: "comp-deccan-handloom",
    companyName: "Deccan Handloom Producers",
    companyUpiId: "deccanhandloom@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "Textured Hand-Tufted Cotton Bathroom & Living Floor Mat",
    category: "Floor mat",
    subCategory: "Geometric Relief Bath Mat",
    price: 599,
    originalPrice: 850,
    discountPercentage: 29,
    stock: 30,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Artisan-tufted geometric relief patterns rendered on 100% thick unbleached cotton base. Heavyweight construction prevents shifting without synthetic rubber backing.",
    weaveDetails: {
      fabric: "100% Unbleached Heavy Handloom Cotton",
      loomType: "Hand-Tufted Frame",
      craftTimeDays: 3,
      originState: "Maharashtra",
      giCertified: false,
      artisanName: "Solapur Craft Cluster",
    },
    dimensions: "45 x 70 cm",
    washCare: "Gentle wash cold, natural air dry.",
    featured: false,
    createdAt: "2026-11-16T17:00:00Z"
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
        productId: "prod-bedsheet-01",
        title: "100% Pure Cotton King Size Bedsheet with 2 Pillow Covers",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
        price: 1299,
        quantity: 1,
        companyId: "comp-kaveri-weavers",
        companyName: "Kaveri Handloom Weavers Society",
        companyUpiId: "kaveriweavers@sbi",
        companyBankName: "State Bank of India (Karur)"
      }
    ],
    companyId: "comp-kaveri-weavers",
    companyName: "Kaveri Handloom Weavers Society",
    totalAmount: 1299,
    payment: {
      method: "UPI",
      upiId: "kaveriweavers@sbi",
      recipientName: "Kaveri Handloom Weavers Society",
      recipientBank: "State Bank of India (A/C: ...0194)",
      status: "VERIFIED",
      transactionRef: "UPI/332145981290/Paytm",
      paidAt: "2026-11-18T14:35:12Z",
      upiDeepLink: "upi://pay?pa=kaveriweavers@sbi&pn=Kaveri%20Handloom&am=1299&cu=INR&tr=ORD-2026-8942"
    },
    status: "IN_TRANSIT",
    shipping: {
      carrier: "India Post Speed Post",
      trackingNumber: "EM942081543IN",
      trackingUrl: "https://www.indiapost.gov.in/",
      estimatedDeliveryDate: "2026-11-22",
      dispatchedDate: "2026-11-19T10:00:00Z"
    },
    timeline: [
      {
        status: "PAYMENT_CONFIRMED",
        title: "Direct UPI Payment Credited",
        description: "Payment of ₹1,299 successfully deposited directly into Kaveri Handloom Weavers Society SBI Account (UTR: UPI/332145981290).",
        location: "SBI Karur Main Branch",
        timestamp: "2026-11-18 14:35",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Quality Inspection & Eco Packaging",
        description: "Bedsheet inspected for thread consistency and packed in moisture-resistant protective cover.",
        location: "Society Warehouse, Karur",
        timestamp: "2026-11-19 08:30",
        completed: true
      },
      {
        status: "DISPATCHED",
        title: "Dispatched via India Post Speed Post",
        description: "Consignment handed over to postal carrier. Consignment No: EM942081543IN.",
        location: "Karur Head Post Office",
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
        productId: "prod-mat-01",
        title: "Non-Slip Cotton Chenille Thick Floor Mat (Set of 2)",
        image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
        price: 499,
        quantity: 1,
        companyId: "comp-kaveri-weavers",
        companyName: "Kaveri Handloom Weavers Society",
        companyUpiId: "kaveriweavers@sbi",
        companyBankName: "State Bank of India (Karur)"
      }
    ],
    companyId: "comp-kaveri-weavers",
    companyName: "Kaveri Handloom Weavers Society",
    totalAmount: 499,
    payment: {
      method: "UPI",
      upiId: "kaveriweavers@sbi",
      recipientName: "Kaveri Handloom Weavers Society",
      recipientBank: "State Bank of India (A/C: ...0194)",
      status: "VERIFIED",
      transactionRef: "UPI/239108420199/GPay",
      paidAt: "2026-11-17T09:17:40Z",
      upiDeepLink: "upi://pay?pa=kaveriweavers@sbi&pn=Kaveri%20Handloom&am=499&cu=INR&tr=ORD-2026-5510"
    },
    status: "OUT_FOR_DELIVERY",
    shipping: {
      carrier: "BlueDart Express",
      trackingNumber: "BD490218940IN",
      trackingUrl: "https://www.bluedart.com/",
      estimatedDeliveryDate: "2026-11-20",
      dispatchedDate: "2026-11-18T11:00:00Z"
    },
    timeline: [
      {
        status: "PAYMENT_CONFIRMED",
        title: "Payment Credited via UPI",
        description: "Amount ₹499 credited directly to Kaveri Handloom Weavers Society account (Ref: UPI/239108420199).",
        location: "SBI Karur",
        timestamp: "2026-11-17 09:17",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Finishing & Packaging",
        description: "Floor mats packed in sealed polybag with handling instructions.",
        location: "Society Warehouse",
        timestamp: "2026-11-17 16:30",
        completed: true
      },
      {
        status: "DISPATCHED",
        title: "Dispatched via BlueDart Express",
        description: "Air Cargo booked under AWB: BD490218940IN.",
        location: "Coimbatore Cargo Terminal",
        timestamp: "2026-11-18 11:00",
        completed: true
      },
      {
        status: "IN_TRANSIT",
        title: "Arrived at Bengaluru Airport Hub",
        description: "Processed through Bengaluru domestic cargo sorting facility.",
        location: "Bengaluru Hub",
        timestamp: "2026-11-19 22:10",
        completed: true
      },
      {
        status: "OUT_FOR_DELIVERY",
        title: "Out for Delivery Today",
        description: "Courier executive (Rajesh Kumar - +91 99002 11223) has left for delivery.",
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
  },
  {
    id: "ORD-2026-7961",
    createdAt: "2026-11-19T11:15:00Z",
    customer: {
      name: "Kavitha Ramesh",
      email: "kavitha.r@example.com",
      phone: "+91 98402 33445",
      address: "12, 4th Cross, Malleshwaram",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560003"
    },
    items: [
      {
        productId: "prod-bedsheet-02",
        title: "Heavy Jacquard Glace Cotton Double Bedsheet",
        image: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
        price: 1450,
        quantity: 1,
        companyId: "comp-mayil-textiles",
        companyName: "Mayil Weavers Cooperative",
        companyUpiId: "mayilweavers@hdfcbank",
        companyBankName: "HDFC Bank (Salem)"
      }
    ],
    companyId: "comp-mayil-textiles",
    companyName: "Mayil Weavers Cooperative",
    totalAmount: 1450,
    payment: {
      method: "UPI",
      upiId: "mayilweavers@hdfcbank",
      recipientName: "Mayil Weavers Cooperative Society",
      recipientBank: "HDFC Bank (A/C: ...0934)",
      status: "VERIFIED",
      transactionRef: "UPI/558912389104/PhonePe",
      paidAt: "2026-11-19T11:20:00Z",
      upiDeepLink: "upi://pay?pa=mayilweavers@hdfcbank&pn=Mayil%20Weavers&am=1450&cu=INR&tr=ORD-2026-7961"
    },
    status: "DELIVERED",
    shipping: {
      carrier: "India Post Speed Post",
      trackingNumber: "EM890123456IN",
      trackingUrl: "https://www.indiapost.gov.in/",
      estimatedDeliveryDate: "2026-11-23",
      dispatchedDate: "2026-11-20T10:00:00Z"
    },
    timeline: [
      {
        status: "PAYMENT_CONFIRMED",
        title: "Direct UPI Payment Credited",
        description: "Payment of ₹1,450 deposited to Mayil Weavers Cooperative HDFC Account.",
        location: "HDFC Salem Branch",
        timestamp: "2026-11-19 11:20",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Quality Check Completed",
        description: "Textile quality verified and packed in eco-friendly linen pouch.",
        location: "Salem Weaving Hub",
        timestamp: "2026-11-19 16:00",
        completed: true
      },
      {
        status: "DISPATCHED",
        title: "Dispatched with Carrier",
        description: "Dispatched via Speed Post under tracking EM890123456IN.",
        location: "Salem HPO",
        timestamp: "2026-11-20 10:00",
        completed: true
      },
      {
        status: "DELIVERED",
        title: "Delivered to Customer",
        description: "Delivered safely and signed by customer.",
        location: "Malleshwaram, Bengaluru",
        timestamp: "2026-11-23 15:30",
        completed: true
      }
    ]
  }
];
