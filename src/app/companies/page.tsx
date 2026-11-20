import React from "react";
import Link from "next/link";
import { getCompanies } from "@/lib/db";
import {
  Building2,
  ShieldCheck,
  MapPin,
  Users,
  CreditCard,
  ArrowRight,
} from "lucide-react";

export default function CompaniesPage() {
  const companies = getCompanies();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 bg-[#F7F2E8]">
      {/* Header */}
      <div className="border-b border-[#E5D9C9] pb-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#722F37] block">
            Weaving Houses Directory
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#332B27]">
            Participating Handloom Houses
          </h1>
          <p className="text-xs sm:text-sm text-[#665A50] font-light leading-relaxed">
            Sri Traders coordinates distribution for four premier manufacturing units. In our direct intermediate model, customer UPI payments transfer <strong>directly to each company’s registered bank account</strong>.
          </p>
        </div>
      </div>

      {/* Houses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#C5A46D] transition-all flex flex-col justify-between shadow-sm"
          >
            <div>
              {/* Banner Image */}
              <div className="h-44 w-full bg-[#F7F2E8] relative overflow-hidden">
                <img
                  src={company.bannerImage}
                  alt={company.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2 text-white">
                    <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-[10px] font-semibold">
                      Est. {company.registeredYear}
                    </span>
                    {company.name.toLowerCase().includes("sri traders") && (
                      <span className="px-2 py-0.5 bg-[#722F37] text-white rounded text-[10px] font-semibold">
                        Central Hub
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#332B27]">
                      {company.name}
                    </h3>
                    <p className="text-xs text-[#665A50] font-light flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#722F37]" />
                      {company.city}, {company.state}
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 bg-[#FFFFFF] text-[#254C3A] border border-[#E5D9C9] text-[10px] font-semibold rounded-[4px] flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3 h-3" /> Verified
                  </span>
                </div>

                <p className="text-xs text-[#665A50] font-light line-clamp-3 leading-relaxed">
                  {company.description}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1.5">
                  {company.specialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium bg-[#F7F2E8] text-[#332B27] px-2 py-0.5 rounded-[4px] border border-[#E5D9C9]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Bank & UPI Details Box */}
                <div className="bg-[#FAF7F1] p-4 rounded-[6px] border border-[#E5D9C9] text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-[#332B27]">
                    <span className="text-[10px] text-[#665A50] uppercase tracking-wider font-semibold flex items-center gap-1">
                      <CreditCard className="w-3 h-3 text-[#722F37]" /> Registered Bank
                    </span>
                    <span className="text-[10px] text-[#254C3A] font-semibold">
                      Direct Settlement
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#665A50]">Bank Name:</span>
                    <span className="font-semibold text-[#332B27]">{company.bankDetails.bankName}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#665A50]">Direct UPI VPA:</span>
                    <span className="font-mono font-bold text-[#722F37] bg-white px-2 py-0.5 rounded border border-[#E5D9C9]">
                      {company.bankDetails.upiId}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="px-6 py-4 bg-[#FAF7F1] border-t border-[#E5D9C9] flex items-center justify-between">
              <span className="text-xs text-[#665A50] flex items-center gap-1 font-light">
                <Users className="w-3.5 h-3.5 text-[#722F37]" /> {company.artisanCount} Weaving Families
              </span>
              <Link
                href={`/companies/${company.id}`}
                className="px-4 py-2 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors flex items-center gap-1"
              >
                <span>View Products</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
