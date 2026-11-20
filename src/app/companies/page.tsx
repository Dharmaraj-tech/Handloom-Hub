import React from "react";
import Link from "next/link";
import { getCompanies } from "@/lib/db";
import {
  Building2,
  ShieldCheck,
  MapPin,
  Users,
  CreditCard,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function CompaniesPage() {
  const companies = getCompanies();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-handloom-100 via-[#faf6f0] to-[#faf6f0] p-8 sm:p-12 rounded-2xl border border-handloom-200">
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-handloom-700 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-handloom-600" /> Cooperative & Guild Directory
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-handloom-950">
            Handloom Weaving Companies & Societies
          </h1>
          <p className="text-sm text-gray-700 leading-relaxed">
            Every company listed here is a registered artisan collective, cooperative society, or heritage handloom guild. In our intermediate architecture, customer payments transfer <strong>directly to each company’s verified bank account via UPI</strong>, guaranteeing that rural craftspersons receive 100% of the value.
          </p>
        </div>
      </div>

      {/* Guilds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-white rounded-2xl overflow-hidden border border-handloom-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              {/* Guild Banner Image */}
              <div className="h-44 w-full bg-handloom-100 relative overflow-hidden">
                <img
                  src={company.bannerImage}
                  alt={company.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2 text-white">
                    <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-md text-xs font-semibold">
                      Est. {company.registeredYear}
                    </span>
                    <span className="px-2.5 py-1 bg-goldenZari-500/80 text-handloom-950 backdrop-blur-md rounded-md text-xs font-bold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> GI Certified
                    </span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-handloom-950">
                      {company.name}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-handloom-600" />
                      {company.city}, {company.state}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold rounded-full flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {company.description}
                </p>

                {/* Specialties Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {company.specialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium bg-handloom-50 text-handloom-800 px-2 py-0.5 rounded-md border border-handloom-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Direct Bank & UPI Routing Specs Box */}
                <div className="bg-[#faf6f0] p-4 rounded-xl border border-handloom-200 text-xs space-y-2">
                  <div className="flex items-center justify-between text-gray-700">
                    <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5 text-handloom-600" /> Society Bank Details
                    </span>
                    <span className="font-mono text-[11px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      Direct Settlement
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Bank:</span>
                    <span className="font-semibold text-gray-900">{company.bankDetails.bankName}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Official UPI ID:</span>
                    <span className="font-mono font-bold text-handloom-900 bg-white px-2 py-0.5 rounded border border-handloom-300">
                      {company.bankDetails.upiId}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-600 flex items-center gap-1.5 font-medium">
                <Users className="w-4 h-4 text-handloom-600" /> {company.artisanCount} Weaving Families
              </span>
              <Link
                href={`/companies/${company.id}`}
                className="px-4 py-2 bg-handloom-700 hover:bg-handloom-800 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <span>View Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
