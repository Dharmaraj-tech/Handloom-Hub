import { Company, Product, Order } from "@/types";

export const initialCompanies: Company[] = [
  {
    id: "comp-sri-traders",
    name: "Sri Traders",
    slug: "sri-traders",
    tagline: "Primary Intermediate Distributor & Handloom Manufacturer",
    description: "Sri Traders is our flagship textile house and central intermediate trading hub, specializing in premium grade 100% cotton bedsheets, high-absorption terry towels, and handwoven floor mats sourced with direct artisan partnerships.",
    state: "Tamil Nadu",
    city: "Karur",
    registeredYear: 2011,
    artisanCount: 140,
    rating: 4.9,
    reviewCount: 520,
    verified: true,
    logo: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80",
    specialties: ["100% Pure Cotton Bedsheets", "600 GSM Terry Towels", "Chenille Floor Mats"],
    bankDetails: {
      accountHolderName: "Sri Traders Commercial Account",
      bankName: "State Bank of India",
      accountNumber: "389104820194",
      ifsc: "SBIN0001248",
      upiId: "sritraders@sbi",
      merchantCode: "SBISRI9210",
    },
    contactPhone: "+91 94432 10987",
    contactEmail: "orders@sritraders.com",
    address: "24, Textile Commercial Complex, Kovai Road, Karur - 639002, Tamil Nadu",
  },
  {
    id: "comp-akm-textiles",
    name: "AKM Textiles",
    slug: "akm-textiles",
    tagline: "Master Jacquard Weaves & Woven Floor Furnishings",
    description: "Renowned handloom textile mill based in Salem textile cluster. AKM Textiles is celebrated for its durable double bedsheets with traditional jacquard borders, yarn-dyed striped towels, and thick braided jute-cotton floor mats.",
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
      accountHolderName: "AKM Textiles Partnership",
      bankName: "HDFC Bank",
      accountNumber: "50200084120934",
      ifsc: "HDFC0000412",
      upiId: "akmtextiles@hdfcbank",
      merchantCode: "HDFCAKM8192",
    },
    contactPhone: "+91 98421 55432",
    contactEmail: "contact@akmtextiles.in",
    address: "18, Weavers Nagar, Omalur Main Road, Salem - 636004, Tamil Nadu",
  },
  {
    id: "comp-abc-textiles",
    name: "ABC Textiles",
    slug: "abc-textiles",
    tagline: "Fine Sateen Linens & Quick-Dry Waffle Towels",
    description: "Established textile company delivering premium home textiles. Produces 300 Thread Count sateen stripe bedsheets, ultra-light honeycomb waffle towels, and plush tufted anti-skid floor mats.",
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
      accountHolderName: "ABC Textiles Manufacturing Ltd",
      bankName: "ICICI Bank",
      accountNumber: "024805004192",
      ifsc: "ICIC0000248",
      upiId: "abctextiles@icicibank",
      merchantCode: "ICICIABC3391",
    },
    contactPhone: "+91 97654 32109",
    contactEmail: "sales@abctextiles.com",
    address: "Plot 104, MIDC Textile Zone, Akkalkot Road, Solapur - 413006, Maharashtra",
  },
  {
    id: "comp-pranav-impex",
    name: "Pranav Impex",
    slug: "pranav-impex",
    tagline: "Export Quality Terry Towels & Heavy Duty Mats",
    description: "Export-oriented textile manufacturer and intermediate supplier. Specialists in heavy GSM plush hospitality towels, traditional Indian block-printed bedsheets, and high-density microfiber floor runners.",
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
      accountHolderName: "Pranav Impex Exports",
      bankName: "Canara Bank",
      accountNumber: "1140101039821",
      ifsc: "CNRB0001140",
      upiId: "pranavimpex@canarabank",
      merchantCode: "CNRBPRAN7421",
    },
    contactPhone: "+91 98120 44321",
    contactEmail: "info@pranavimpex.com",
    address: "52, Industrial Area, Sector 25, Panipat - 132103, Haryana",
  }
];

export const initialProducts: Product[] = [
  // --- BEDSHEETS ---
  {
    id: "prod-bedsheet-01",
    companyId: "comp-sri-traders",
    companyName: "Sri Traders",
    companyUpiId: "sritraders@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "Sri Traders 100% Pure Cotton King Size Bedsheet with 2 Pillow Covers",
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
    description: "Premium breathable 100% combed cotton double bedsheet crafted by Sri Traders. Features authentic handloom weave with fast reactive dyes that maintain rich vibrancy after repeated washing.",
    weaveDetails: {
      fabric: "100% Pure Combed Cotton (220 TC)",
      loomType: "Handloom / Auto-Loom Weave",
      craftTimeDays: 4,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Sri Traders Weaving Unit",
    },
    dimensions: "108 x 108 inches (King Size) + 2 Pillow Covers (18 x 27 inches)",
    washCare: "Machine wash cold with like colors. Tumble dry gentle.",
    featured: true,
    createdAt: "2026-11-10T10:00:00Z"
  },
  {
    id: "prod-bedsheet-02",
    companyId: "comp-akm-textiles",
    companyName: "AKM Textiles",
    companyUpiId: "akmtextiles@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "AKM Textiles Heavy Jacquard Glace Cotton Double Bedsheet",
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
    description: "Heavy-duty jacquard woven bedsheet from AKM Textiles with elegant geometric self-weave patterns. Wrinkle-resistant and tailored for all-season everyday luxury.",
    weaveDetails: {
      fabric: "Glace Cotton & Mercerized Yarn Blend",
      loomType: "Jacquard Powerloom",
      craftTimeDays: 5,
      originState: "Tamil Nadu",
      giCertified: false,
      artisanName: "AKM Weaving Division",
    },
    dimensions: "90 x 100 inches (Queen/Double) + 2 Pillow Covers",
    washCare: "Normal wash, do not bleach.",
    featured: true,
    createdAt: "2026-11-12T11:00:00Z"
  },
  {
    id: "prod-bedsheet-03",
    companyId: "comp-abc-textiles",
    companyName: "ABC Textiles",
    companyUpiId: "abctextiles@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "ABC Textiles 300 TC Luxury Sateen Stripe Bedsheet Set",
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
      artisanName: "ABC Solapur Unit",
    },
    dimensions: "100 x 108 inches with 2 Queen Pillowcases",
    washCare: "Warm machine wash, iron on cotton setting.",
    featured: true,
    createdAt: "2026-11-14T09:30:00Z"
  },
  {
    id: "prod-bedsheet-04",
    companyId: "comp-pranav-impex",
    companyName: "Pranav Impex",
    companyUpiId: "pranavimpex@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "Pranav Impex Traditional Hand-Woven Indigo Dabu Print Double Bedsheet",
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
      artisanName: "Master Printer R. Sharma",
    },
    dimensions: "90 x 100 inches (Double Bed)",
    washCare: "Gentle cold wash for natural dyes.",
    featured: false,
    createdAt: "2026-11-15T12:00:00Z"
  },

  // --- TOWELS ---
  {
    id: "prod-towel-01",
    companyId: "comp-sri-traders",
    companyName: "Sri Traders",
    companyUpiId: "sritraders@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "Sri Traders 600 GSM Ultra Soft Terry Bath Towels (Pack of 2)",
    category: "Towels",
    subCategory: "Luxury Bath Towels",
    price: 799,
    originalPrice: 1199,
    discountPercentage: 33,
    stock: 40,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Plush 600 GSM thick combed cotton towels manufactured in Karur by Sri Traders. Dense zero-twist loops provide instant moisture absorption and cloud-like softness.",
    weaveDetails: {
      fabric: "100% Zero-Twist Combed Cotton (600 GSM)",
      loomType: "Terry Rapier Loom",
      craftTimeDays: 2,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Sri Traders Terry Division",
    },
    dimensions: "70 x 140 cm (Large Bath Towel) - Set of 2",
    washCare: "Wash before first use. Machine wash warm without fabric softener.",
    featured: true,
    createdAt: "2026-11-16T08:00:00Z"
  },
  {
    id: "prod-towel-02",
    companyId: "comp-abc-textiles",
    companyName: "ABC Textiles",
    companyUpiId: "abctextiles@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "ABC Textiles Quick-Dry Honeycomb Waffle Weave Bath Towel",
    category: "Towels",
    subCategory: "Waffle Weave Towel",
    price: 650,
    originalPrice: 899,
    discountPercentage: 28,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Lightweight, lint-free waffle weave towel that dries up to 40% faster than standard terry towels. Perfect for daily bath and travel.",
    weaveDetails: {
      fabric: "100% Natural Pre-Washed Cotton (380 GSM)",
      loomType: "Honeycomb Waffle Loom",
      craftTimeDays: 3,
      originState: "Maharashtra",
      giCertified: false,
      artisanName: "ABC Weaving Floor",
    },
    dimensions: "75 x 150 cm",
    washCare: "Machine wash cold, line dry.",
    featured: false,
    createdAt: "2026-11-16T14:00:00Z"
  },
  {
    id: "prod-towel-03",
    companyId: "comp-pranav-impex",
    companyName: "Pranav Impex",
    companyUpiId: "pranavimpex@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "Pranav Impex Super Absorbent 700 GSM Hotel Collection Bath Sheet",
    category: "Towels",
    subCategory: "Hotel Bath Sheet",
    price: 850,
    originalPrice: 1250,
    discountPercentage: 32,
    stock: 28,
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Extra large 700 GSM oversized bath sheet used by 5-star hotel chains. Substantial weight, double-stitched reinforced hem, and maximum absorbency.",
    weaveDetails: {
      fabric: "100% Ring-Spun Long Staple Cotton (700 GSM)",
      loomType: "High-Speed Terry Loom",
      craftTimeDays: 2,
      originState: "Haryana",
      giCertified: false,
      artisanName: "Pranav Export Division",
    },
    dimensions: "80 x 160 cm (Extra Large Bath Sheet)",
    washCare: "Warm wash, tumble dry medium.",
    featured: true,
    createdAt: "2026-11-17T11:00:00Z"
  },
  {
    id: "prod-towel-04",
    companyId: "comp-akm-textiles",
    companyName: "AKM Textiles",
    companyUpiId: "akmtextiles@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "AKM Textiles Handloom Yarn-Dyed Striped Cotton Bath Towel (Set of 2)",
    category: "Towels",
    subCategory: "Handloom Striped Towel",
    price: 599,
    originalPrice: 850,
    discountPercentage: 29,
    stock: 50,
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Traditional yarn-dyed handloom towels woven with double cotton threads for everyday durability and quick drying in Indian tropical climates.",
    weaveDetails: {
      fabric: "100% Pure Indian Cotton (450 GSM)",
      loomType: "Handloom Frame Loom",
      craftTimeDays: 4,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "Salem Handloom Weavers Unit",
    },
    dimensions: "75 x 145 cm - Pack of 2",
    washCare: "Machine wash cold.",
    featured: false,
    createdAt: "2026-11-17T16:00:00Z"
  },

  // --- FLOOR MATS ---
  {
    id: "prod-mat-01",
    companyId: "comp-sri-traders",
    companyName: "Sri Traders",
    companyUpiId: "sritraders@sbi",
    companyBankName: "State Bank of India (Karur)",
    title: "Sri Traders Non-Slip Cotton Chenille Thick Floor Mat (Set of 2)",
    category: "Floor mat",
    subCategory: "Anti-Skid Floor Mat",
    price: 499,
    originalPrice: 750,
    discountPercentage: 33,
    stock: 60,
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Ultra absorbent thick cotton chenille floor mat with hot-melt anti-skid rubber backing. Ideal for bedroom entrance, bathroom doors, and kitchen areas.",
    weaveDetails: {
      fabric: "Thick Cotton Chenille with Non-Slip TPR Backing",
      loomType: "Tufting Loom",
      craftTimeDays: 2,
      originState: "Tamil Nadu",
      giCertified: false,
      artisanName: "Sri Traders Furnishings",
    },
    dimensions: "40 x 60 cm (Set of 2 Mats)",
    washCare: "Machine wash cold gentle cycle. Do not wring.",
    featured: true,
    createdAt: "2026-11-18T09:00:00Z"
  },
  {
    id: "prod-mat-02",
    companyId: "comp-akm-textiles",
    companyName: "AKM Textiles",
    companyUpiId: "akmtextiles@hdfcbank",
    companyBankName: "HDFC Bank (Salem)",
    title: "AKM Textiles Heavy Handloom Braided Jute & Cotton Floor Mat",
    category: "Floor mat",
    subCategory: "Eco-Friendly Jute Mat",
    price: 550,
    originalPrice: 799,
    discountPercentage: 31,
    stock: 30,
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Hand-braided natural golden jute intermeshed with recycled cotton yarn. Heavyweight, reversible, dirt-trapping, and brings a warm organic feel to any doorway.",
    weaveDetails: {
      fabric: "Natural Golden Jute & Handloom Cotton Weave",
      loomType: "Hand Braided Pit Loom",
      craftTimeDays: 5,
      originState: "Tamil Nadu",
      giCertified: true,
      artisanName: "M. Palanisamy & Weavers",
    },
    dimensions: "45 x 75 cm (Large Door Mat)",
    washCare: "Spot clean or shake off dirt. Do not soak in water.",
    featured: true,
    createdAt: "2026-11-18T14:00:00Z"
  },
  {
    id: "prod-mat-03",
    companyId: "comp-pranav-impex",
    companyName: "Pranav Impex",
    companyUpiId: "pranavimpex@canarabank",
    companyBankName: "Canara Bank (Panipat)",
    title: "Pranav Impex High-Density Microfiber Living Room Floor Runner Mat",
    category: "Floor mat",
    subCategory: "Long Floor Runner",
    price: 699,
    originalPrice: 999,
    discountPercentage: 30,
    stock: 25,
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Long bedside and hallway runner mat engineered with high-density microfiber yarns. Cushions feet, traps dust, and features a heavy non-slip rubber grip.",
    weaveDetails: {
      fabric: "High Density Microfiber Pile with Rubber Grip",
      loomType: "Precision Tufted Machine Loom",
      craftTimeDays: 2,
      originState: "Haryana",
      giCertified: false,
      artisanName: "Pranav Mat Division",
    },
    dimensions: "45 x 120 cm (Long Runner)",
    washCare: "Vacuum clean or gentle hand wash.",
    featured: false,
    createdAt: "2026-11-19T08:30:00Z"
  },
  {
    id: "prod-mat-04",
    companyId: "comp-abc-textiles",
    companyName: "ABC Textiles",
    companyUpiId: "abctextiles@icicibank",
    companyBankName: "ICICI Bank (Solapur)",
    title: "ABC Textiles Textured Hand-Tufted Cotton Bathroom & Living Floor Mat",
    category: "Floor mat",
    subCategory: "Textured Cotton Mat",
    price: 599,
    originalPrice: 850,
    discountPercentage: 29,
    stock: 35,
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Classic geometric embossed pattern with high-low tufted cotton loops. Highly absorbent, machine washable, and crafted with anti-slip backing.",
    weaveDetails: {
      fabric: "100% Tufted Cotton Surface",
      loomType: "Hand-Guided Tuft Loom",
      craftTimeDays: 3,
      originState: "Maharashtra",
      giCertified: false,
      artisanName: "Solapur Craft Cluster",
    },
    dimensions: "50 x 80 cm",
    washCare: "Machine wash cold separately.",
    featured: true,
    createdAt: "2026-11-19T10:00:00Z"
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
        title: "Sri Traders 100% Pure Cotton King Size Bedsheet with 2 Pillow Covers",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
        price: 1299,
        quantity: 1,
        companyId: "comp-sri-traders",
        companyName: "Sri Traders",
        companyUpiId: "sritraders@sbi",
        companyBankName: "State Bank of India (Karur)"
      }
    ],
    companyId: "comp-sri-traders",
    companyName: "Sri Traders",
    totalAmount: 1299,
    payment: {
      method: "UPI",
      upiId: "sritraders@sbi",
      recipientName: "Sri Traders Commercial Account",
      recipientBank: "State Bank of India (A/C: ...0194)",
      status: "VERIFIED",
      transactionRef: "UPI/332145981290/Paytm",
      paidAt: "2026-11-18T14:35:12Z",
      upiDeepLink: "upi://pay?pa=sritraders@sbi&pn=Sri%20Traders&am=1299&cu=INR&tr=ORD-2026-8942"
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
        description: "Payment of ₹1,299 successfully deposited directly into Sri Traders SBI Account (UTR: UPI/332145981290).",
        location: "SBI Karur Main Branch",
        timestamp: "2026-11-18 14:35",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Quality Inspection & Eco Packaging",
        description: "Bedsheet inspected for thread consistency and packed in moisture-resistant protective cover.",
        location: "Sri Traders Warehouse, Karur",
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
        title: "Sri Traders Non-Slip Cotton Chenille Thick Floor Mat (Set of 2)",
        image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
        price: 499,
        quantity: 1,
        companyId: "comp-sri-traders",
        companyName: "Sri Traders",
        companyUpiId: "sritraders@sbi",
        companyBankName: "State Bank of India (Karur)"
      }
    ],
    companyId: "comp-sri-traders",
    companyName: "Sri Traders",
    totalAmount: 499,
    payment: {
      method: "UPI",
      upiId: "sritraders@sbi",
      recipientName: "Sri Traders Commercial Account",
      recipientBank: "State Bank of India (A/C: ...0194)",
      status: "VERIFIED",
      transactionRef: "UPI/239108420199/GPay",
      paidAt: "2026-11-17T09:17:40Z",
      upiDeepLink: "upi://pay?pa=sritraders@sbi&pn=Sri%20Traders&am=499&cu=INR&tr=ORD-2026-5510"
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
        description: "Amount ₹499 credited directly to Sri Traders account (Ref: UPI/239108420199).",
        location: "SBI Karur",
        timestamp: "2026-11-17 09:17",
        completed: true
      },
      {
        status: "PREPARING",
        title: "Finishing & Packaging",
        description: "Floor mats packed in sealed polybag with handling instructions.",
        location: "Sri Traders Warehouse",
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
  }
];
