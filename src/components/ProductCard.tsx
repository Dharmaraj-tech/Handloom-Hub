"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { Sparkles, MapPin, ShoppingBag, Eye, Check, ShieldCheck } from "lucide-react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-handloom-200/80 hover:border-handloom-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-[4/5] overflow-hidden bg-handloom-50">
          <Link href={`/products/${product.id}`}>
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </Link>

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.weaveDetails.giCertified && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-handloom-900/90 text-goldenZari-400 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm">
                <Sparkles className="w-3 h-3 text-goldenZari-400" /> GI Certified
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[10px] font-medium bg-white/95 text-gray-800 backdrop-blur-md px-2 py-0.5 rounded-full shadow-sm">
              <MapPin className="w-3 h-3 text-handloom-600" /> {product.weaveDetails.originState}
            </span>
          </div>

          {/* Discount Pill */}
          {product.discountPercentage > 0 && (
            <div className="absolute top-3 right-3 bg-terracotta-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm">
              {product.discountPercentage}% OFF
            </div>
          )}

          {/* Quick View Button Overlay */}
          <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
            <Link
              href={`/products/${product.id}`}
              className="flex-1 py-2 px-3 bg-white/90 hover:bg-white text-handloom-950 text-xs font-semibold rounded-xl text-center shadow backdrop-blur-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" /> View Craft Details
            </Link>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 sm:p-5">
          {/* Artisan Society Name */}
          <div className="flex items-center justify-between text-xs text-handloom-700 mb-1.5">
            <Link
              href={`/companies/${product.companyId}`}
              className="font-medium hover:underline hover:text-handloom-900 line-clamp-1 flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-handloom-600 shrink-0" />
              <span>{product.companyName}</span>
            </Link>
          </div>

          {/* Product Title */}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-serif text-base font-semibold text-gray-900 line-clamp-2 group-hover:text-handloom-700 transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>

          {/* Weave Fabric detail */}
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
            {product.weaveDetails.fabric} • {product.weaveDetails.loomType}
          </p>
        </div>
      </div>

      {/* Price & Action Bottom Row */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 border-t border-handloom-100/60 mt-2 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-handloom-950">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[10px] text-emerald-700 block font-medium">
            Direct UPI to Weavers
          </span>
        </div>

        <button
          onClick={handleAddToCart}
          className={`p-2.5 rounded-xl font-medium text-xs flex items-center gap-1.5 transition-all shadow-sm ${
            isAdded
              ? "bg-green-600 text-white"
              : "bg-handloom-700 hover:bg-handloom-800 text-white"
          }`}
          title="Add to Handloom Bag"
        >
          {isAdded ? (
            <>
              <Check className="w-4 h-4" /> Added
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" /> Add
            </>
          )}
        </button>
      </div>
    </div>
  );
}
