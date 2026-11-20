# LoomVeda | Intermediate Handloom E-Commerce Marketplace

An e-commerce marketplace platform tailored for traditional Indian handlooms and artisan weaving societies.

## Architecture & Core Features

### 1. Intermediate Marketplace Model
- Connects multiple independent handloom societies, cooperatives, and master weaver guilds across India:
  - **Kanchipuram Heritage Silk Weavers Co-operative** (Tamil Nadu)
  - **Chanderi Weavers Vikas Samiti** (Madhya Pradesh)
  - **Pochampally Ikat Handloom Producers Collective** (Telangana)
  - **Kashmir Pashmina & Kani Artisan Guild** (Jammu & Kashmir)
  - **Sambalpuri Bastralaya Handloom Cooperative** (Odisha)
- The platform operates as an aggregator/intermediate showcase, while preserving artisan identity, Silk Mark certifications, and GI (Geographical Indication) authenticity.

### 2. Direct-to-Company Bank Settlement via UPI
- **Zero Intermediary Escrow Lag**: When a customer places an order, payment does not sit in a middleman escrow. 
- The system generates a **dynamic UPI Intent & QR Code** (`upi://pay?pa=...&pn=...&am=...&cu=INR&tr=...`) linked directly to **that particular company's verified UPI ID and Bank Account**.
- Supports one-tap payment on mobile (Google Pay, PhonePe, Paytm, BHIM, CRED, any Indian banking app) and desktop dynamic QR scan.
- Customers verify payments via UPI UTR / Reference ID, and audit proof is permanently recorded on the order.

### 3. Real-Time Consignment & Order Tracking
- Dedicated `/track-order` search portal by **Order ID** (e.g. `ORD-2026-8942`) or customer phone number.
- Visual interactive timeline featuring:
  1. Direct UPI Payment Credited (with UTR & bank audit proof)
  2. Weaving Quality Inspection & Silk Mark Verification
  3. Consignment Dispatched with Carrier (India Post Speed Post / BlueDart Express / Delhivery)
  4. Real-time In-Transit Checkpoints
  5. Out for Delivery
  6. Final Delivery
- Live Consignment AWB numbers with direct carrier tracking links and estimated delivery timers.

### 4. Artisan Cooperative & Guild Dashboard (`/vendor`)
- **Fulfillment Management**: Societies can advance order statuses, add dispatch AWB tracking numbers, and publish location checkpoint notes.
- **Add New Handloom Products**: Upload new textiles with fabric composition, loom type, crafting time in days, master artisan name, and GI tag certification.
- **Bank & UPI Configuration**: Configure each society's official UPI ID, Bank Name, Account Number, and IFSC code.

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node.js 22)
- npm 10+

### Run Locally
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

The application runs on `http://localhost:3000`.

### Key Pages
- Storefront & Hero: [`/`](http://localhost:3000)
- Handloom Catalog & Filter: [`/products`](http://localhost:3000/products)
- Weaving Societies Directory: [`/companies`](http://localhost:3000/companies)
- Shopping Bag: [`/cart`](http://localhost:3000/cart)
- Direct UPI Checkout: [`/checkout`](http://localhost:3000/checkout)
- Consignment Tracking Portal: [`/track-order`](http://localhost:3000/track-order)
- Guild & Vendor Dashboard: [`/vendor`](http://localhost:3000/vendor)
