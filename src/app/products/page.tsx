"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Product, Company } from "@/types";
import ProductCard from "@/components/ProductCard";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import { Filter, Search, RotateCcw, Award } from "lucide-react";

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
          const matchFabric = (p.weaveDetails?.fabric || "").toLowerCase().includes(q);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 bg-[#FAF7F2]">
      {/* Editorial Header with Classic Provenance Crest */}
      <div className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Curated Collections</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1412]">
            Collections Archive
          </h1>
          <p className="font-serif italic text-sm sm:text-base text-[#7A1B28] font-semibold">
            &ldquo;Every piece tells a story of heritage and craftsmanship.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed">
            Every textile is woven on traditional handlooms and fulfilled directly by certified Weavers Societies. Discover combed cotton double bedsheets, plush waffle towels, and hand-tufted floor furnishings.
          </p>
        </div>

        <div className="shrink-0">
          <CornerQuoteBadge
            quote="Experience the true art of traditional handloom weaving."
            authorOrContext="100% Authentic Handloom"
            variant="crest"
          />
        </div>
      </div>

      {/* Filter Bar (Clean & Horizontal / Minimal) */}
      <div className="bg-[#FFFFFF] p-4 sm:p-5 rounded-[8px] border border-[#E5D9C9] flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 w-full lg:max-w-sm">
          <input
            type="text"
            placeholder="Search bedsheets, towels, mats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF7F2] pl-9 pr-3 py-2 text-base sm:text-xs text-[#1A1412] placeholder-[#665A50] border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#7A1B28]"
          />
          <Search className="w-3.5 h-3.5 text-[#665A50] absolute left-3 top-1/2 -translate-y-1/2" />
        </div>

        {/* Filter Selectors */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-3 w-full lg:w-auto">
          {/* Category */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1.5 text-xs text-[#1A1412] min-w-0">
            <span className="font-semibold text-[#665A50] shrink-0">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto min-w-0 bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-3 py-2 sm:py-1.5 text-base sm:text-xs font-bold text-[#1A1412] focus:outline-none focus:border-[#7A1B28]"
            >
              <option value="all">All Collections</option>
              <option value="Bedsheet">Bedsheet</option>
              <option value="Towels">Towels</option>
              <option value="Floor mat">Floor mat</option>
            </select>
          </div>

          {/* Company */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1.5 text-xs text-[#1A1412] min-w-0">
            <span className="font-semibold text-[#665A50] shrink-0">Society / Supplier:</span>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full sm:w-auto sm:max-w-[220px] min-w-0 bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-3 py-2 sm:py-1.5 text-base sm:text-xs font-bold text-[#1A1412] focus:outline-none focus:border-[#7A1B28]"
            >
              <option value="all">All Societies</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1.5 text-xs text-[#1A1412] min-w-0">
            <span className="font-semibold text-[#665A50] shrink-0">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full sm:w-auto min-w-0 bg-[#FAF7F2] border border-[#E5D9C9] rounded-[6px] px-3 py-2 sm:py-1.5 text-base sm:text-xs font-bold text-[#1A1412] focus:outline-none focus:border-[#7A1B28]"
            >
              <option value="featured">Featured Weaves</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {/* Reset */}
          {(selectedCategory !== "all" || selectedCompany !== "all" || searchQuery.trim()) && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-[#7A1B28] hover:underline font-bold px-2 py-1 justify-self-start"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block w-8 h-8 border-2 border-[#7A1B28] border-t-transparent rounded-full animate-spin"></div>
          <p className="font-serif text-sm text-[#665A50] mt-3">Loading handwoven collections...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] p-12 text-center rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
          <p className="font-serif text-lg text-[#1A1412]">No authentic handloom textiles found.</p>
          <p className="text-xs text-[#665A50]">Try adjusting your search or category filters.</p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-[#7A1B28] text-white rounded text-xs uppercase font-bold"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center font-serif">Loading Handloom Collections...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
