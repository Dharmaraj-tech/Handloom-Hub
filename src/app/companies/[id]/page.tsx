import React from "react";
import Link from "next/link";
import { getCompanyById, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import {
  Building2,
  MapPin,
  ShieldCheck,
  CreditCard,
  Users,
  Sparkles,
  Phone,
  Mail,
  ArrowLeft,
} from "lucide-react";

export default function CompanyDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const company = getCompanyById(params.id);

  if (!company) {
    return (
      <div className="max-w-xl mx-auto py-24 text-center px-4">
        <h2 className="font-serif text-2xl font-bold text-gray-900">Company Not Found</h2>
        <p className="text-sm text-gray-500 mt-2">The handloom society you are looking for does not exist.</p>
        <Link
          href="/companies"
          className="mt-6 inline-block px-6 py-2 bg-handloom-700 text-white rounded-lg text-sm font-semibold"
        >
          Back to Societies Directory
        </Link>
      </div>
    );
  }

  const products = getProducts({ companyId: company.id });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/companies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-handloom-800 hover:text-handloom-950"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Societies Directory
        </Link>
      </div>

      {/* Society Hero Banner */}
      <div className="bg-white rounded-3xl overflow-hidden border border-handloom-200 shadow-md">
        <div className="h-60 sm:h-72 w-full relative">
          <img
            src={company.bannerImage}
            alt={company.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 inset-x-6 sm:inset-x-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 bg-goldenZari-500 text-handloom-950 text-xs font-bold rounded">
                  GI Tagged Weavers
                </span>
                <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded">
                  Est. {company.registeredYear}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold">{company.name}</h1>
              <p className="text-xs sm:text-sm text-handloom-200 flex items-center gap-2 mt-1">
                <MapPin className="w-4 h-4" /> {company.city}, {company.state} • {company.artisanCount} Master Weavers
              </p>
            </div>
          </div>
        </div>

        {/* Company Bank & UPI Highlights */}
        <div className="p-6 sm:p-8 bg-[#faf6f0] border-t border-handloom-200 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <span className="text-xs text-gray-500 uppercase tracking-wider block">Cooperative Bio</span>
            <p className="text-xs text-gray-700 leading-relaxed">{company.description}</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs text-gray-500 uppercase tracking-wider block">Official Registered Bank</span>
            <p className="text-sm font-bold text-gray-900">{company.bankDetails.bankName}</p>
            <p className="text-xs text-gray-600 font-mono">A/C: {company.bankDetails.accountNumber}</p>
            <p className="text-xs text-gray-600 font-mono">IFSC: {company.bankDetails.ifsc}</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-handloom-300 shadow-sm space-y-1">
            <span className="text-xs text-handloom-700 font-semibold uppercase tracking-wider flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5" /> Direct UPI Routing
            </span>
            <p className="text-xs text-gray-600">Payments made for this society’s products transfer directly to:</p>
            <p className="text-sm font-mono font-bold text-handloom-950 select-all bg-handloom-50 p-1.5 rounded border border-handloom-200">
              {company.bankDetails.upiId}
            </p>
          </div>
        </div>
      </div>

      {/* Society Products Catalog */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-handloom-950">
            Handlooms Crafted by {company.name} ({products.length})
          </h2>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <p className="text-sm text-gray-500">No products currently active for this society.</p>
          </div>
        )}
      </div>
    </div>
  );
}
