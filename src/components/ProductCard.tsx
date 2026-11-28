"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { Heart, ShoppingBag, Check } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="group bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#C5A46D] transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Large Vertical Product Photography with Subtle Hover Zoom */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F7F2E8]">
          <Link href={`/products/${product.id}`} className="block w-full h-full">
            <img
              src={product.images[0] || "/handloom-sketch.jpg"}
              alt={product.title}
              className="w-full h-full object-cover editorial-img-zoom"
            />
          </Link>

          {/* Minimal Wishlist Icon */}
          <button
            onClick={handleWishlist}
            className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#332B27] flex items-center justify-center transition-colors shadow-sm"
            title="Add to Wishlist"
            aria-label="Add to Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-[#722F37] text-[#722F37]" : "stroke-[1.5]"
              }`}
            />
          </button>

          {/* Subtle Category & Authentic Pill */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-auto flex flex-wrap items-center gap-1 sm:gap-1.5">
            <span className="text-[9px] sm:text-[10px] tracking-wider uppercase font-semibold bg-[#FFFFFF]/95 text-[#332B27] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-[6px] border border-[#E5D9C9] shadow-sm">
              {product.category}
            </span>
            <span className="text-[8px] sm:text-[9px] uppercase tracking-wider font-bold bg-[#801824] text-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-[6px] shadow-sm">
              100% Authentic
            </span>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="p-3 sm:p-5 space-y-1.5">
          {/* Vendor Name in Heritage Burgundy */}
          <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#801824] font-bold">
            <Link
              href={`/companies/${product.companyId}`}
              className="hover:text-[#5A101A] transition-colors line-clamp-1"
            >
              {product.companyName}
            </Link>
          </div>

          {/* Product Title in Deep Rich Black-Charcoal */}
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-serif text-sm sm:text-base font-bold text-[#1A1412] line-clamp-2 group-hover:text-[#801824] transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* Weave Specification */}
          {product.weaveDetails?.fabric && (
            <p className="text-xs text-[#3A2D27] font-normal line-clamp-1 pt-0.5">
              {product.weaveDetails.fabric}
            </p>
          )}
        </div>
      </div>

      {/* Price & Action Bottom Row */}
      <div className="p-3 sm:p-5 pt-2 sm:pt-0 border-t border-[#E5D9C9]/80 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-2">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-serif text-base sm:text-lg font-bold text-[#801824]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#735A4B] line-through font-normal">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold text-[#185338] bg-[#E7F3EC] px-1.5 py-0.5 rounded border border-[#C2DFCF] inline-block mt-0.5 max-w-full truncate">
            Handloom Mark • {product.companyName}
          </span>
        </div>

        {/* Clean Add to Cart CTA */}
        <button
          onClick={handleAddToCart}
          className={`w-full sm:w-auto justify-center shrink-0 py-2 px-3.5 rounded-[8px] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm ${
            isAdded
              ? "bg-[#185338] text-white"
              : "bg-[#801824] hover:bg-[#63101A] text-white"
          }`}
          title="Add to Cart"
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.75]" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
