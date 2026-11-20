"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Product, Company } from "@/types";
import { useCart } from "@/context/CartContext";
import UpiPaymentModal from "@/components/UpiPaymentModal";
import {
  Sparkles,
  ShieldCheck,
  CreditCard,
  Truck,
  Heart,
  Share2,
  Clock,
  CheckCircle2,
  Building2,
  ShoppingBag,
  ArrowRight,
  Info,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [company, setCompany] = useState<Company | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  // Quick direct UPI buy modal state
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

          // Fetch company details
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
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-handloom-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center px-4">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Product Not Found</h2>
        <p className="text-sm text-gray-500 mt-2">The handloom textile you are looking for may have been sold or moved.</p>
        <Link
          href="/products"
          className="mt-6 inline-block px-6 py-2.5 bg-handloom-700 text-white rounded-xl text-sm font-semibold hover:bg-handloom-800"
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
    // Generate a quick direct order
    try {
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: product.companyId,
          customer: {
            name: "Direct UPI Patron",
            email: "patron@example.com",
            phone: "+91 98401 23456",
            address: "Customer Address",
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560001",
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-500 flex items-center gap-2">
        <Link href="/" className="hover:text-handloom-900">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-handloom-900">Handlooms</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium truncate max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Col: Image Gallery (5 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-handloom-100 border border-handloom-200 shadow-md relative">
            <img
              src={selectedImage || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.weaveDetails.giCertified && (
              <div className="absolute top-4 left-4 bg-handloom-950/90 text-goldenZari-400 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow">
                <Sparkles className="w-4 h-4 text-goldenZari-400" /> GI Certified Craft
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === img
                      ? "border-handloom-700 ring-2 ring-handloom-700/20"
                      : "border-gray-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Col: Details, Direct UPI Info & Purchase (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Artisan Society Card Banner */}
          <Link
            href={`/companies/${product.companyId}`}
            className="flex items-center gap-3 p-3.5 bg-white rounded-xl border border-handloom-200 hover:border-handloom-400 shadow-sm transition-all group"
          >
            <div className="w-10 h-10 rounded-lg bg-handloom-100 overflow-hidden shrink-0">
              <img
                src={company?.logo || "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80"}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block">
                Handcrafted By Cooperative
              </span>
              <h4 className="text-xs font-bold text-gray-900 group-hover:text-handloom-700 transition-colors truncate">
                {product.companyName}
              </h4>
            </div>
            <span className="text-xs text-handloom-700 font-semibold group-hover:translate-x-0.5 transition-transform">
              View Profile &rarr;
            </span>
          </Link>

          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-handloom-950 leading-tight">
              {product.title}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Category: <span className="capitalize text-gray-800 font-medium">{product.category}</span> • Origin: <span className="font-medium text-gray-800">{product.weaveDetails.originState}</span>
            </p>
          </div>

          {/* Price & Direct UPI settlement guarantee */}
          <div className="p-4 bg-gradient-to-br from-[#faf6f0] to-handloom-100/70 rounded-2xl border border-handloom-200 space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-handloom-950">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs bg-terracotta-600 text-white font-bold px-2 py-0.5 rounded-full">
                    {product.discountPercentage}% OFF
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-800 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Direct Bank Payment via UPI: 100% credited to {product.companyName}</span>
            </div>
            <div className="text-[11px] text-gray-600 font-mono">
              Society UPI: <strong>{product.companyUpiId}</strong> ({product.companyBankName})
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <p>{product.description}</p>
          </div>

          {/* Weave Specifications Table */}
          <div className="bg-white rounded-2xl p-5 border border-handloom-200 shadow-sm space-y-3">
            <h3 className="font-serif text-sm font-bold text-handloom-950 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-goldenZari-500" /> Authentic Craft Specifications
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-[#faf6f0] rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">Fabric Composition</span>
                <span className="font-semibold text-gray-900">{product.weaveDetails.fabric}</span>
              </div>
              <div className="p-2.5 bg-[#faf6f0] rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">Loom Type</span>
                <span className="font-semibold text-gray-900">{product.weaveDetails.loomType}</span>
              </div>
              <div className="p-2.5 bg-[#faf6f0] rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">Crafting Time</span>
                <span className="font-semibold text-gray-900">{product.weaveDetails.craftTimeDays} Days to Weave</span>
              </div>
              <div className="p-2.5 bg-[#faf6f0] rounded-xl">
                <span className="text-gray-500 block text-[10px] uppercase">Master Weaver</span>
                <span className="font-semibold text-gray-900">{product.weaveDetails.artisanName}</span>
              </div>
              {product.weaveDetails.zariType && (
                <div className="p-2.5 bg-[#faf6f0] rounded-xl col-span-2">
                  <span className="text-gray-500 block text-[10px] uppercase">Zari & Embellishment</span>
                  <span className="font-semibold text-gray-900">{product.weaveDetails.zariType}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <label className="text-xs font-semibold text-gray-700">Quantity:</label>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-sm hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-sm hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 bg-white border-2 border-handloom-700 hover:bg-handloom-50 text-handloom-900 rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Handloom Bag</span>
              </button>

              <button
                onClick={handleDirectBuyWithUpi}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-handloom-800 to-handloom-900 hover:from-handloom-900 hover:to-black text-white rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4 text-goldenZari-400" />
                <span>Direct Buy with UPI</span>
              </button>
            </div>

            {addedToast && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-xs text-green-800 flex items-center justify-between animate-fadeIn">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" /> Added to your shopping bag!
                </span>
                <Link href="/cart" className="font-bold underline">
                  View Bag &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Delivery & Live Tracking Assurance */}
          <div className="p-4 bg-white rounded-xl border border-handloom-200 flex items-start gap-3">
            <Truck className="w-5 h-5 text-handloom-700 shrink-0 mt-0.5" />
            <div className="text-xs text-gray-600">
              <strong className="text-gray-900 block">Live Consignment Tracking Included</strong>
              Dispatched with India Post Speed Post / BlueDart Express directly from the weaving society. Real-time checkpoints will be viewable on your tracking page.
            </div>
          </div>
        </div>
      </div>

      {/* UPI Payment Modal for Direct Buy */}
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
