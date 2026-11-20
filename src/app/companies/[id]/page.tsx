import React from "react";
import Link from "next/link";
import { getCompanyById, getProducts } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import {
  MapPin,
  CreditCard,
  Users,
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
      <div className="max-w-xl mx-auto py-24 text-center px-4 bg-[#F7F2E8]">
        <h2 className="font-serif text-2xl font-bold text-[#332B27]">Company Not Found</h2>
        <p className="text-xs text-[#665A50] mt-2">The requested textile company could not be found.</p>
        <Link
          href="/companies"
          className="mt-6 inline-block px-6 py-2.5 bg-[#722F37] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold"
        >
          Back to Directory
        </Link>
      </div>
    );
  }

  const products = getProducts({ companyId: company.id });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 bg-[#F7F2E8]">
      {/* Back button */}
      <div>
        <Link
          href="/companies"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#722F37] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Houses Directory
        </Link>
      </div>

      {/* House Hero Banner */}
      <div className="bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] shadow-sm">
        <div className="h-56 sm:h-64 w-full relative">
          <img
            src={company.bannerImage}
            alt={company.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 inset-x-6 sm:inset-x-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md text-white text-[10px] font-semibold rounded">
                  Est. {company.registeredYear}
                </span>
                {company.name.toLowerCase().includes("sri traders") && (
                  <span className="px-2 py-0.5 bg-[#722F37] text-white text-[10px] font-semibold rounded">
                    Central Platform Hub
                  </span>
                )}
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-normal">{company.name}</h1>
              <p className="text-xs text-[#E8DDCC] flex items-center gap-2 mt-1 font-light">
                <MapPin className="w-3.5 h-3.5" /> {company.city}, {company.state} • {company.artisanCount} Master Weavers
              </p>
            </div>
          </div>
        </div>

        {/* Bank & UPI Routing Highlight */}
        <div className="p-6 sm:p-8 bg-[#FAF7F1] border-t border-[#E5D9C9] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-[#665A50] font-semibold block">Overview</span>
            <p className="text-xs text-[#665A50] font-light leading-relaxed">{company.description}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-[#665A50] font-semibold block">Official Bank Details</span>
            <p className="text-xs font-bold text-[#332B27]">{company.bankDetails.bankName}</p>
            <p className="text-[11px] text-[#665A50] font-mono">A/C: {company.bankDetails.accountNumber}</p>
            <p className="text-[11px] text-[#665A50] font-mono">IFSC: {company.bankDetails.ifsc}</p>
          </div>

          <div className="bg-[#FFFFFF] p-4 rounded-[6px] border border-[#E5D9C9] space-y-1">
            <span className="text-[10px] text-[#722F37] font-semibold uppercase tracking-wider flex items-center gap-1">
              <CreditCard className="w-3 h-3" /> Direct UPI VPA
            </span>
            <p className="text-[11px] text-[#665A50] font-light">Payments for this house deposit directly to:</p>
            <p className="text-xs font-mono font-bold text-[#722F37] select-all bg-[#F7F2E8] p-1.5 rounded border border-[#E5D9C9]">
              {company.bankDetails.upiId}
            </p>
          </div>
        </div>
      </div>

      {/* House Products Catalog */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl font-normal text-[#332B27]">
          Textiles Crafted by {company.name} ({products.length})
        </h2>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-[8px] border border-[#E5D9C9]">
            <p className="text-xs text-[#665A50]">No products currently active for this company.</p>
          </div>
        )}
      </div>
    </div>
  );
}
