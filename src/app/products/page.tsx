"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Product, Company } from "@/types";
import ProductCard from "@/components/ProductCard";
import { Filter, Search, RotateCcw } from "lucide-react";

export const dynamic = "force-dynamic";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("query") || "";
  const initialCompany = searchParams.get("companyId") || "all";

  const [products, setProducts] = useState<Product[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCompany, setSelectedCompany] = useState(initialCompany);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  useEffect(() => {
    async function fetchData() {
      try {
        const [prodRes, compRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/companies"),
        ]);
        const prodData = await prodRes.json();
        const compData = await compRes.json();

        if (prodData.success) setProducts(prodData.products);
        if (compData.success) setCompanies(compData.companies);
      } catch (e) {
        console.error("Failed to load catalog data", e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (searchParams.get("category")) {
      setSelectedCategory(searchParams.get("category") || "all");
    }
    if (searchParams.get("query")) {
      setSearchQuery(searchParams.get("query") || "");
    }
    if (searchParams.get("companyId")) {
      setSelectedCompany(searchParams.get("companyId") || "all");
    }
  }, [searchParams]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (
          selectedCategory !== "all" &&
          p.category.toLowerCase() !== selectedCategory.toLowerCase()
        ) {
          return false;
        }
        if (selectedCompany !== "all" && p.companyId !== selectedCompany) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchCompany = p.companyName.toLowerCase().includes(q);
          const matchFabric = p.weaveDetails.fabric.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchCompany && !matchFabric) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, selectedCategory, selectedCompany, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedCompany("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#F7F2E8]">
      {/* Editorial Header */}
      <div className="border-b border-[#E5D9C9] pb-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#722F37] block">
            Sri Traders Textile Archive
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#332B27]">
            Handwoven Catalog
          </h1>
          <p className="text-xs sm:text-sm text-[#665A50] font-light leading-relaxed">
            Every product is handwoven and fulfilled directly by AKM Textiles, ABC Textiles, Sri Traders, or Pranav Impex. Payments route directly to each company's verified bank account via UPI.
          </p>
        </div>
      </div>

      {/* Filter Bar (Clean & Horizontal / Minimal) */}
      <div className="bg-[#FFFFFF] p-4 sm:p-5 rounded-[8px] border border-[#E5D9C9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <input
            type="text"
            placeholder="Search bedsheets, towels, mats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F7F2E8] pl-9 pr-3 py-2 text-xs text-[#332B27] placeholder-[#665A50] border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#722F37]"
          />
          <Search className="w-3.5 h-3.5 text-[#665A50] absolute left-3 top-2.5" />
        </div>

        {/* Filter Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Category */}
          <div className="flex items-center gap-1.5 text-xs text-[#332B27]">
            <span className="font-medium text-[#665A50]">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#F7F2E8] border border-[#E5D9C9] rounded-[6px] px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#722F37]"
            >
              <option value="all">All Categories</option>
              <option value="Bedsheet">Bedsheet</option>
              <option value="Towels">Towels</option>
              <option value="Floor mat">Floor mat</option>
            </select>
          </div>

          {/* Company */}
          <div className="flex items-center gap-1.5 text-xs text-[#332B27]">
            <span className="font-medium text-[#665A50]">Company:</span>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="bg-[#F7F2E8] border border-[#E5D9C9] rounded-[6px] px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#722F37]"
            >
              <option value="all">All Companies</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1.5 text-xs text-[#332B27]">
            <span className="font-medium text-[#665A50]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#F7F2E8] border border-[#E5D9C9] rounded-[6px] px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#722F37]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Reset */}
          {(selectedCategory !== "all" || selectedCompany !== "all" || searchQuery.trim()) && (
            <button
              onClick={resetFilters}
              className="text-xs text-[#722F37] hover:underline font-medium flex items-center gap-1 px-2 py-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Product Results */}
      <div>
        <div className="text-xs text-[#665A50] mb-4">
          Showing <strong>{filteredProducts.length}</strong> items in collection
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xs text-[#665A50] mt-3 font-light">Loading textiles...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          /* 4-column desktop, 2-column mobile as per prompt */
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] p-8 space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#332B27]">
              No textiles found matching your selection
            </h3>
            <p className="text-xs text-[#665A50] font-light max-w-sm mx-auto">
              Please try adjusting your category or company filter to see available handlooms.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white text-xs uppercase tracking-wider font-semibold rounded-[8px]"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F2E8]">
          <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
