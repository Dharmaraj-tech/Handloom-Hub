"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Product, Company } from "@/types";
import { useCart } from "@/context/CartContext";
import UpiPaymentModal from "@/components/UpiPaymentModal";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Building2,
  ShoppingBag,
  ArrowRight,
  Heart,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  // Direct UPI buy modal state
  const [isUpiModalOpen, setIsUpiModalOpen] = useState(false);
  const [directOrderId, setDirectOrderId] = useState<string>("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
          setSelectedImage(data.product.images[0]);

          const compRes = await fetch(`/api/companies/${data.product.companyId}`);
          const compData = await compRes.json();
          if (compData.success) {
            setCompany(compData.company);
          }
        }
      } catch (e) {
        console.error("Error fetching product details", e);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F2E8]">
        <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center px-4 bg-[#F7F2E8]">
        <h2 className="font-serif text-2xl font-bold text-[#332B27]">Textile Not Found</h2>
        <p className="text-xs text-[#665A50] mt-2">The textile item you requested is not currently in the catalog.</p>
        <Link
          href="/products"
          className="mt-6 inline-block px-6 py-2.5 bg-[#722F37] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
        >
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleDirectBuyWithUpi = async () => {
    try {
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: product.companyId,
          customer: {
            name: "Direct Patron",
            email: "patron@example.com",
            phone: "+91 94432 10987",
            address: "Delivery Address",
            city: "Chennai",
            state: "Tamil Nadu",
            pincode: "600001",
          },
          items: [
            {
              productId: product.id,
              title: product.title,
              image: product.images[0],
              price: product.price,
              quantity,
              companyId: product.companyId,
              companyName: product.companyName,
              companyUpiId: product.companyUpiId,
              companyBankName: product.companyBankName,
            },
          ],
        }),
      });

      const orderData = await orderRes.json();
      if (orderData.success) {
        setDirectOrderId(orderData.order.id);
        setIsUpiModalOpen(true);
      }
    } catch (err) {
      console.error("Error creating direct buy order:", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 bg-[#F7F2E8]">
      {/* Editorial Breadcrumbs */}
      <nav className="text-xs tracking-wider uppercase text-[#665A50] font-light flex items-center gap-2">
        <Link href="/" className="hover:text-[#722F37]">Sri Traders</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#722F37]">Textiles</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-[#722F37]">{product.category}</Link>
        <span>/</span>
        <span className="text-[#332B27] font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
        {/* Left Column: Large Image Gallery (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#E5D9C9] shadow-sm relative">
            <img
              src={selectedImage || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-[#FFFFFF]/95 text-[#332B27] px-3 py-1 rounded-[6px] text-[10px] uppercase tracking-wider font-semibold border border-[#E5D9C9]">
              {product.category}
            </div>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-24 rounded-[6px] overflow-hidden border transition-all ${
                    selectedImage === img
                      ? "border-[#722F37] ring-1 ring-[#722F37]"
                      : "border-[#E5D9C9] opacity-75 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Editorial Product Information (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Vendor / Company Header */}
          <div className="border-b border-[#E5D9C9] pb-4">
            <div className="flex items-center justify-between">
              <Link
                href={`/companies/${product.companyId}`}
                className="text-xs uppercase tracking-[0.16em] text-[#665A50] hover:text-[#722F37] font-medium"
              >
                {product.companyName}
              </Link>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-[#254C3A] bg-[#FFFFFF] px-2.5 py-0.5 rounded-[4px] border border-[#E5D9C9]">
                Verified House
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27] mt-2 leading-tight">
              {product.title}
            </h1>
          </div>

          {/* Clearly Visible Price in Burgundy (#722F37) */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#722F37]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#665A50]/70 line-through font-light">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#722F37] font-semibold">
                    ({product.discountPercentage}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#665A50] font-light">
              Inclusive of all taxes. Free Pan-India insured consignment delivery.
            </p>
          </div>

          {/* Direct UPI Routing Assurance Box */}
          <div className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E5D9C9] space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[11px] font-semibold text-[#332B27] uppercase tracking-wider flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#722F37]" />
                <span>Direct UPI Settlement</span>
              </span>
              <span className="font-mono text-[11px] font-bold text-[#722F37]">
                {product.companyUpiId}
              </span>
            </div>
            <p className="text-[11px] text-[#665A50] font-light leading-relaxed">
              Payments made for this textile are dispatched directly into the verified bank account of <strong>{product.companyName}</strong> ({product.companyBankName}).
            </p>
          </div>

          {/* Description */}
          <div className="text-xs sm:text-sm text-[#665A50] font-light leading-relaxed space-y-2">
            <p>{product.description}</p>
          </div>

          {/* Fabric & Weaving Specifications */}
          <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E5D9C9] space-y-3">
            <h3 className="font-serif text-xs uppercase tracking-[0.15em] font-semibold text-[#332B27]">
              Textile Specifications
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-[#F7F2E8] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-light">Material</span>
                <span className="font-semibold text-[#332B27]">{product.weaveDetails.fabric}</span>
              </div>
              <div className="p-2.5 bg-[#F7F2E8] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-light">Loom Type</span>
                <span className="font-semibold text-[#332B27]">{product.weaveDetails.loomType}</span>
              </div>
              <div className="p-2.5 bg-[#F7F2E8] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-light">Dimensions</span>
                <span className="font-semibold text-[#332B27]">{product.dimensions}</span>
              </div>
              <div className="p-2.5 bg-[#F7F2E8] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-light">Origin Cluster</span>
                <span className="font-semibold text-[#332B27]">{product.weaveDetails.originState}</span>
              </div>
            </div>
          </div>

          {/* Clean Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <label className="text-xs uppercase tracking-wider font-semibold text-[#332B27]">Quantity:</label>
              <div className="flex items-center border border-[#E5D9C9] rounded-[6px] bg-[#FFFFFF]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-xs text-[#332B27] hover:bg-[#F7F2E8]"
                >
                  -
                </button>
                <span className="px-3.5 py-1.5 text-xs font-semibold text-[#332B27]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-xs text-[#332B27] hover:bg-[#F7F2E8]"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons: Burgundy Add to Cart + Ivory Buy Now Secondary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={handleDirectBuyWithUpi}
                className="w-full py-3.5 px-4 bg-[#F7F2E8] hover:bg-[#E8DDCC] text-[#722F37] border border-[#722F37] rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy Now with UPI</span>
              </button>
            </div>

            {addedToast && (
              <div className="p-3 bg-[#FFFFFF] border border-[#254C3A] rounded-[8px] text-xs text-[#254C3A] flex items-center justify-between animate-fadeIn">
                <span className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Added to your shopping bag
                </span>
                <Link href="/cart" className="font-bold underline text-[#722F37]">
                  View Bag &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Consignment Tracking Note */}
          <div className="p-3.5 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] flex items-center gap-3">
            <Truck className="w-4 h-4 text-[#722F37] shrink-0" />
            <span className="text-xs text-[#665A50] font-light">
              Trackable via India Post Speed Post / BlueDart with live consignment checkpoints on this site.
            </span>
          </div>
        </div>
      </div>

      {/* Direct UPI Modal */}
      {isUpiModalOpen && (
        <UpiPaymentModal
          isOpen={isUpiModalOpen}
          onClose={() => setIsUpiModalOpen(false)}
          orderId={directOrderId}
          totalAmount={product.price * quantity}
          companyName={product.companyName}
          companyUpiId={product.companyUpiId}
          companyBankName={product.companyBankName}
        />
      )}
    </div>
  );
}
