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
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover editorial-img-zoom"
            />
          </Link>

          {/* Minimal Wishlist Icon */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFFFFF]/90 hover:bg-[#FFFFFF] text-[#332B27] flex items-center justify-center transition-colors shadow-sm"
            title="Add to Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-[#722F37] text-[#722F37]" : "stroke-[1.5]"
              }`}
            />
          </button>

          {/* Subtle Category Pill */}
          <div className="absolute bottom-3 left-3">
            <span className="text-[10px] tracking-wider uppercase font-semibold bg-[#FFFFFF]/95 text-[#332B27] px-2.5 py-1 rounded-[6px] border border-[#E5D9C9] shadow-sm">
              {product.category}
            </span>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="p-4 sm:p-5 space-y-1.5">
          {/* Vendor Name in Muted Text */}
          <div className="text-[11px] uppercase tracking-wider text-[#665A50] font-medium">
            <Link
              href={`/companies/${product.companyId}`}
              className="hover:text-[#722F37] transition-colors line-clamp-1"
            >
              {product.companyName}
            </Link>
          </div>

          {/* Product Title in Elegant Serif */}
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-serif text-sm sm:text-base font-semibold text-[#332B27] line-clamp-2 group-hover:text-[#722F37] transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* Weave Specification */}
          <p className="text-[11px] text-[#665A50] font-light line-clamp-1 pt-0.5">
            {product.weaveDetails.fabric}
          </p>
        </div>
      </div>

      {/* Price & Action Bottom Row */}
      <div className="p-4 sm:p-5 pt-0 border-t border-[#E5D9C9]/50 mt-2 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-base sm:text-lg font-bold text-[#722F37]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#665A50]/70 line-through font-light">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium text-[#254C3A] block">
            Direct UPI to {product.companyName}
          </span>
        </div>

        {/* Clean Add to Cart CTA */}
        <button
          onClick={handleAddToCart}
          className={`py-2 px-3.5 rounded-[8px] text-xs font-semibold flex items-center gap-1.5 transition-all ${
            isAdded
              ? "bg-[#254C3A] text-white"
              : "bg-[#722F37] hover:bg-[#5e262c] text-white"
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
