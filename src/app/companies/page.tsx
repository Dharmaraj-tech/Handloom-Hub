import React from "react";
import Link from "next/link";
import { getPublicCompanies } from "@/lib/supabase/storefront";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import {
  Building2,
  ShieldCheck,
  MapPin,
  Users,
  CreditCard,
  ArrowRight,
  Award,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Suppliers & Weavers Societies | HANDLOOM HUB",
  description:
    "Explore our verified suppliers and master weavers societies across Karur, Salem, Solapur, and Panipat.",
};

export default async function CompaniesPage() {
  const companies = await getPublicCompanies();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12 bg-[#FAF7F2]">
      {/* Editorial Header with Classic Provenance Crest */}
      <div className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-12 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Suppliers & Collectives</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1412]">
            Participating Weavers Societies & Suppliers
          </h1>
          <p className="font-serif italic text-sm sm:text-base text-[#7A1B28] font-semibold">
            &ldquo;Crafted by master weavers, passed down through generations.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed">
            HANDLOOM HUB coordinates distribution directly for authenticated weavers societies and artisan clusters, guaranteeing 100% genuine handloom provenance, ethical wages, and transparent dispatch.
          </p>
        </div>

        <div className="shrink-0">
          <CornerQuoteBadge
            quote="Timeless traditional weaves from the heart of Tamil Nadu."
            authorOrContext="Suppliers Directory"
            variant="crest"
          />
        </div>
      </div>

      {/* Houses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-[#FFFFFF] rounded-[8px] overflow-hidden border border-[#E5D9C9] hover:border-[#7A1B28] transition-all flex flex-col justify-between shadow-sm group"
          >
            <div>
              {/* Banner Image */}
              <div className="h-44 w-full bg-[#FAF7F2] relative overflow-hidden">
                <img
                  src={company.bannerImage}
                  alt={company.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2 text-white">
                    <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-[10px] font-semibold">
                      Est. {company.registeredYear}
                    </span>
                    <span className="px-2 py-0.5 bg-[#7A1B28] text-white rounded text-[10px] font-semibold">
                      Weavers Society
                    </span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-white p-0.5 border border-[#D9CDBF] shrink-0 shadow-sm">
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-xl font-bold text-[#1A1412] group-hover:text-[#7A1B28] transition-colors">
                        {company.name}
                      </h3>
                      <p className="text-xs text-[#665A50] font-medium flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#7A1B28] shrink-0" />
                        {company.city}, {company.state}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 bg-[#FFFFFF] text-[#254C3A] border border-[#E5D9C9] text-[10px] font-bold rounded-[4px] flex items-center gap-1 shrink-0">
                    <ShieldCheck className="w-3 h-3" /> 100% Authentic
                  </span>
                </div>

                <p className="text-xs text-[#4A3B32] font-normal line-clamp-3 leading-relaxed">
                  {company.description}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1.5">
                  {company.specialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium bg-[#FAF7F2] text-[#1A1412] px-2 py-0.5 rounded-[4px] border border-[#E5D9C9]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Artisan Assurance Box */}
                <div className="bg-[#FAF7F2] p-4 rounded-[6px] border border-[#E5D9C9] text-xs space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#1A1412]">
                    <span className="text-[10px] text-[#7A1B28] uppercase tracking-wider font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#254C3A]" /> Certified Society Looms
                    </span>
                    <span className="text-[10px] text-[#254C3A] font-semibold bg-[#E7F3EC] px-2 py-0.5 rounded border border-[#C2DFCF]">
                      Active Weavers Guild
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-2 text-xs">
                    <span className="text-[#665A50]">Origin Cluster:</span>
                    <span className="font-semibold text-[#1A1412] text-right">{company.city}, {company.state}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2 text-xs">
                    <span className="text-[#665A50]">Weaving Looms:</span>
                    <span className="font-medium text-[#1A1412] text-right">
                      {company.artisanCount} Master Weavers (Est. {company.registeredYear})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="px-5 sm:px-6 py-4 bg-[#FAF7F2] border-t border-[#E5D9C9] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#665A50] flex items-center gap-1 font-medium">
                <Users className="w-3.5 h-3.5 text-[#7A1B28]" /> {company.artisanCount} Weaving Families
              </span>
              <Link
                href={`/companies/${company.id}`}
                className="px-4 py-2 bg-[#7A1B28] hover:bg-[#60141F] text-white rounded-[6px] text-xs uppercase tracking-wider font-bold transition-colors flex items-center gap-1.5 shadow-sm"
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
