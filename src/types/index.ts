export interface BankDetails {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  upiId: string;
  merchantCode?: string;
}

export interface WeaveDetails {
  fabric: string;
  loomType: string;
  craftTimeDays: number;
  originState: string;
  giCertified: boolean;
  artisanName: string;
  zariType?: string;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  state: string;
  city: string;
  registeredYear: number;
  artisanCount: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  logo: string;
  bannerImage: string;
  specialties: string[];
  bankDetails: BankDetails;
  contactPhone: string;
  contactEmail: string;
  address: string;
}

export interface Product {
  id: string;
  companyId: string;
  companyName: string;
  companyUpiId: string;
  companyBankName: string;
  title: string;
  category: "Bedsheet" | "Towels" | "Floor mat" | string;
  subCategory: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  stock: number;
  images: string[];
  description: string;
  weaveDetails: WeaveDetails;
  dimensions: string;
  washCare: string;
  featured: boolean;
  isActive?: boolean;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  companyId: string;
  companyName: string;
  companyUpiId: string;
  companyBankName: string;
}

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface PaymentDetails {
  method: "UPI";
  upiId: string;
  recipientName: string;
  recipientBank: string;
  status: "PENDING" | "PAID" | "VERIFIED" | "FAILED";
  transactionRef?: string;
  paidAt?: string;
  upiDeepLink: string;
}

export interface ShippingDetails {
  carrier: string;
  trackingNumber: string;
  trackingUrl: string;
  estimatedDeliveryDate: string;
  dispatchedDate?: string;
}

export interface TimelineEvent {
  status: string;
  title: string;
  description: string;
  location?: string;
  timestamp: string;
  completed: boolean;
}

export type OrderStatus =
  | "PAYMENT_PENDING"
  | "PAYMENT_CONFIRMED"
  | "PREPARING"
  | "DISPATCHED"
  | "IN_TRANSIT"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED";

export interface Order {
  id: string;
  createdAt: string;
  customer: CustomerDetails;
  items: OrderItem[];
  companyId: string;
  companyName: string;
  totalAmount: number;
  payment: PaymentDetails;
  status: OrderStatus;
  shipping: ShippingDetails;
  timeline: TimelineEvent[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
