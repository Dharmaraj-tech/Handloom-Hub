"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Product, Company } from "@/types";
import ProductCard from "@/components/ProductCard";
import { Filter, Search, RotateCcw, Sparkles } from "lucide-react";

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
  const [selectedState, setSelectedState] = useState("all");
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

  // Update when URL searchParams change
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

  // Available unique states
  const states = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.weaveDetails?.originState) set.add(p.weaveDetails.originState);
    });
    return Array.from(set);
  }, [products]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategory !== "all" && p.category !== selectedCategory) {
          return false;
        }
        if (selectedCompany !== "all" && p.companyId !== selectedCompany) {
          return false;
        }
        if (
          selectedState !== "all" &&
          p.weaveDetails.originState.toLowerCase() !== selectedState.toLowerCase()
        ) {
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
  }, [products, selectedCategory, selectedCompany, selectedState, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedCompany("all");
    setSelectedState("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-handloom-100 to-[#faf6f0] p-8 rounded-2xl border border-handloom-200">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-handloom-700 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-goldenZari-600" /> Authentic Indian Handlooms
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-handloom-950">
            Handwoven Catalog
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            Every product is handwoven by verified weavers cooperatives. When you purchase, your payment routes <strong>directly via UPI to that specific artisan cooperative’s bank account</strong>.
          </p>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="space-y-6 bg-white p-6 rounded-2xl border border-handloom-200 h-fit shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-handloom-100">
            <div className="flex items-center gap-2 font-serif text-base font-bold text-handloom-950">
              <Filter className="w-4 h-4 text-handloom-700" />
              <span>Filters</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-xs text-handloom-700 hover:text-handloom-950 flex items-center gap-1 font-medium"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Search Box */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700 block">
              Search Textiles
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search zari, silk, ikat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-handloom-500"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700 block">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-handloom-500 font-medium"
            >
              <option value="all">All Categories</option>
              <option value="saree">Sarees (Kanchipuram, Chanderi, Ikat)</option>
              <option value="dupatta">Dupattas & Stoles</option>
              <option value="shawl">Pashmina & Woolen Shawls</option>
              <option value="kurta">Kurta & Fabrics</option>
            </select>
          </div>

          {/* Artisan Weaving Guild Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700 block">
              Weaving Society / Company
            </label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full p-2.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-handloom-500 font-medium"
            >
              <option value="all">All Handloom Companies</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* State / Origin Filter */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700 block">
              Origin State
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full p-2.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-handloom-500 font-medium"
            >
              <option value="all">All Origin States</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-700 block">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full p-2.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-handloom-500 font-medium"
            >
              <option value="featured">Featured Handlooms</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Results List */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-xs text-gray-600">
            <span>
              Showing <strong>{filteredProducts.length}</strong> authenticated handlooms
            </span>
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <div className="w-10 h-10 border-4 border-handloom-700 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-gray-500 mt-4">Loading artisan collections...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300 p-8">
              <p className="text-base font-serif font-bold text-gray-800">
                No handloom products found matching your filter.
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Try selecting "All Categories" or clear the search keywords.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-handloom-700 text-white text-xs font-semibold rounded-lg hover:bg-handloom-800"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-handloom-700 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

