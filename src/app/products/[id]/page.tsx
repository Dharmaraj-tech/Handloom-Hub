"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Product, Company } from "@/types";
import { useCart } from "@/context/CartContext";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Building2,
  ShoppingBag,
  ArrowRight,
  Heart,
  Award,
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

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();
        if (data.success && data.product) {
          setProduct(data.product);
          setSelectedImage(data.product.images?.[0] || "/handloom-sketch.jpg");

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
        <div className="w-8 h-8 border-2 border-[#801824] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center px-4 bg-[#F7F2E8]">
        <h2 className="font-serif text-2xl font-bold text-[#1A1412]">Textile Not Found</h2>
        <p className="text-xs text-[#665A50] mt-2">The textile item you requested is not currently in the catalog.</p>
        <Link
          href="/products"
          className="mt-6 inline-block px-6 py-2.5 bg-[#801824] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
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

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 bg-[#F7F2E8]">
      {/* Editorial Breadcrumbs */}
      <nav className="text-xs tracking-wider uppercase text-[#665A50] font-medium flex flex-wrap items-center gap-x-2 gap-y-1">
        <Link href="/" className="hover:text-[#801824]">HANDLOOM HUB</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-[#801824]">Collections</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-[#801824]">{product.category}</Link>
        <span>/</span>
        <span className="text-[#1A1412] font-bold truncate max-w-full sm:max-w-xs">{product.title}</span>
      </nav>

      {/* Main Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* Left Column: Large Image Gallery with Corner Quote (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[3/4] rounded-[8px] overflow-hidden bg-[#FFFFFF] border border-[#E5D9C9] shadow-sm relative">
            <img
              src={selectedImage || product.images?.[0] || "/handloom-sketch.jpg"}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-[#FFFFFF]/95 text-[#1A1412] px-3 py-1 rounded-[6px] text-[10px] uppercase tracking-wider font-bold border border-[#E5D9C9]">
              {product.category}
            </div>

            {/* Classic Heritage Seal on Product Image */}
            <div className="hidden sm:flex absolute bottom-4 left-4 right-4 z-10 justify-center">
              <CornerQuoteBadge
                quote="Crafted by master weavers, passed down through generations."
                authorOrContext="100% Authentic"
                variant="crest"
              />
            </div>
          </div>

          <div className="flex sm:hidden justify-center">
            <CornerQuoteBadge
              quote="Crafted by master weavers, passed down through generations."
              authorOrContext="100% Authentic"
              variant="crest"
            />
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-24 shrink-0 rounded-[6px] overflow-hidden border transition-all ${
                    selectedImage === img
                      ? "border-[#801824] ring-1 ring-[#801824]"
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/companies/${product.companyId}`}
                className="text-xs uppercase tracking-[0.16em] text-[#801824] hover:underline font-bold"
              >
                {product.companyName}
              </Link>
              <span className="text-[10px] tracking-wider uppercase font-bold text-[#254C3A] bg-[#FFFFFF] px-2.5 py-0.5 rounded-[4px] border border-[#E5D9C9] flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3 h-3 text-[#254C3A]" /> Direct Weavers Society
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-2 leading-tight">
              {product.title}
            </h1>
            {product.subCategory && (
              <p className="text-xs text-[#665A50] font-medium mt-1">
                {product.subCategory}
              </p>
            )}

            <p className="font-serif italic text-xs text-[#801824] mt-1 font-medium">
              &ldquo;Every piece tells a story of heritage and craftsmanship.&rdquo;
            </p>
          </div>

          {/* Clearly Visible Price in Burgundy (#801824) */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#801824]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#665A50]/70 line-through font-light">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-[#801824] font-bold">
                    ({product.discountPercentage}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="text-[11px] text-[#665A50] font-medium">
              100% Authentic Handloom products Direct from Weavers Society • Free Pan-India Insured Delivery
            </p>
          </div>

          {/* Authentic Handloom Sourcing Assurance Box */}
          <div className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E5D9C9] space-y-1.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[11px] font-bold text-[#1A1412] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#254C3A]" />
                <span>Authentic Handloom Sourcing</span>
              </span>
              <span className="text-xs font-bold text-[#801824]">
                {product.companyName}
              </span>
            </div>
            <p className="text-xs text-[#4A3B32] font-normal leading-relaxed">
              Woven with traditional handloom techniques passed down for generations by master artisans of <strong>{product.companyName}</strong>. Fulfilled directly from the society with zero intermediary markups.
            </p>
          </div>

          {/* Description */}
          <div className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed space-y-2">
            <p>{product.description}</p>
          </div>

          {/* Fabric & Weaving Specifications */}
          <div className="bg-[#FFFFFF] p-5 rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-xs uppercase tracking-[0.15em] font-bold text-[#1A1412]">
                Handloom Textile Specifications
              </h3>
              {product.weaveDetails?.giCertified && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#254C3A] bg-[#E7F3EC] px-2 py-0.5 rounded border border-[#C2DFCF]">
                  <Award className="w-3 h-3" /> GI Certified
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Material</span>
                <span className="font-bold text-[#1A1412]">{product.weaveDetails?.fabric || "100% Handloom Textile"}</span>
              </div>
              <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Loom Type</span>
                <span className="font-bold text-[#1A1412]">{product.weaveDetails?.loomType || "Traditional Handloom"}</span>
              </div>
              <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Dimensions</span>
                <span className="font-bold text-[#1A1412]">{product.dimensions || "Standard Dimensions"}</span>
              </div>
              <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Origin Cluster</span>
                <span className="font-bold text-[#1A1412]">{product.weaveDetails?.originState || company?.state || "India"}</span>
              </div>
              {product.washCare && (
                <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                  <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Wash Care</span>
                  <span className="font-bold text-[#1A1412]">{product.washCare}</span>
                </div>
              )}
              {(product.weaveDetails?.craftTimeDays > 0 || product.weaveDetails?.artisanName) && (
                <div className="p-2.5 bg-[#FAF6EE] rounded-[6px]">
                  <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Craftsmanship</span>
                  <span className="font-bold text-[#1A1412]">
                    {[
                      product.weaveDetails?.artisanName,
                      product.weaveDetails?.craftTimeDays > 0
                        ? `${product.weaveDetails.craftTimeDays} days weave`
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" • ")}
                  </span>
                </div>
              )}
              {product.weaveDetails?.zariType && (
                <div className="p-2.5 bg-[#FAF6EE] rounded-[6px] sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-medium">Zari / Border</span>
                  <span className="font-bold text-[#1A1412]">{product.weaveDetails.zariType}</span>
                </div>
              )}
            </div>
          </div>

          {/* Clean Quantity Selector & Action Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-4">
              <label className="text-xs uppercase tracking-wider font-bold text-[#1A1412]">Quantity:</label>
              <div className="flex items-center border border-[#E5D9C9] rounded-[6px] bg-[#FFFFFF]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-xs text-[#1A1412] hover:bg-[#FAF6EE] font-bold"
                >
                  -
                </button>
                <span className="px-3.5 py-1.5 text-xs font-bold text-[#1A1412]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-xs text-[#1A1412] hover:bg-[#FAF6EE] font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons: Burgundy Add to Cart + Ivory Buy Now Secondary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 bg-[#801824] hover:bg-[#9B212E] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 px-4 bg-[#FAF6EE] hover:bg-[#E8DDCC] text-[#801824] border-2 border-[#801824] rounded-[8px] text-xs uppercase tracking-[0.14em] font-bold transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Buy Now — Checkout</span>
              </button>
            </div>

            {addedToast && (
              <div className="p-3 bg-[#FFFFFF] border border-[#254C3A] rounded-[8px] text-xs text-[#254C3A] flex flex-wrap items-center justify-between gap-2 animate-fadeIn shadow-sm">
                <span className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#254C3A]" /> Added to your shopping bag
                </span>
                <Link href="/cart" className="font-bold underline text-[#801824]">
                  View Bag &rarr;
                </Link>
              </div>
            )}
          </div>

          {/* Consignment Tracking Note */}
          <div className="p-3.5 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] flex items-center gap-3 shadow-sm">
            <Truck className="w-4 h-4 text-[#801824] shrink-0" />
            <span className="text-xs text-[#665A50] font-normal">
              Trackable via India Post Speed Post / BlueDart with live consignment checkpoints on HANDLOOM HUB.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
