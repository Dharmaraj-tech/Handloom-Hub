import React from "react";
import Link from "next/link";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import {
  Award,
  Sparkles,
  ShieldCheck,
  Heart,
  ArrowRight,
  Compass,
  CheckCircle2,
  Bookmark,
} from "lucide-react";

export const metadata = {
  title: "Our Prides | HANDLOOM HUB",
  description:
    "Explore the pride of Indian textile heritage: GI tagged handlooms, master weaver societies of Tamil Nadu, and century-old pit loom craft.",
};

export default function OurPridesPage() {
  const heritageWeaves = [
    {
      title: "Karur Combed Cotton Bed Linens",
      region: "Karur, Tamil Nadu",
      tag: "Textile Capital of TN",
      badge: "GI Recognized Region",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      description:
        "Woven on wide-frame wooden looms using long-staple combed cotton yarns. Passed down across 4 generations of master weavers who calibrate every warp thread by hand.",
      highlights: ["300+ Thread Count", "100% Breathable Combed Cotton", "Azo-Free Eco Reactive Dyes"],
      link: "/products?category=Bedsheet",
    },
    {
      title: "Salem Jacquard & Dabu Border Weaves",
      region: "Salem, Tamil Nadu",
      tag: "Silk & Cotton Cluster",
      badge: "Heritage Masterpiece",
      image: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80",
      description:
        "Intricate geometric borders and floral jacquard pallus crafted on specialized punch-card wooden looms. Renowned across South India for unmatched crispness and structural longevity.",
      highlights: ["Punch-Card Loom Jacquards", "Mercerized Pure Cotton", "Reinforced Selvedge Edges"],
      link: "/products?category=Bedsheet",
    },
    {
      title: "Bhavani Jamakkalam & Hand-Tufted Mats",
      region: "Bhavani & Karur, Tamil Nadu",
      tag: "Protected GI Heritage",
      badge: "UNESCO Recognized Craft",
      image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
      description:
        "The world-renowned heavy-warp floor textiles of Bhavani. Spun from dense cotton and dyed in vivid traditional pigments on heavy wooden pit looms.",
      highlights: ["Heavy-Duty Pit Loom Weave", "Non-Slip Pure Cotton", "Reversible Dual-Face Craft"],
      link: "/products?category=Floor mat",
    },
    {
      title: "Zero-Twist & Honeycomb Waffle Terry",
      region: "Tamil Nadu Weavers Co-operative",
      tag: "Master Terry Looms",
      badge: "Ultra-Absorbent Purity",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
      description:
        "Crafted with hollow-core cotton loops that breathe and absorb water instantly. A delicate interplay of warp tension and shuttle speed that only veteran artisans can maintain.",
      highlights: ["600-700 GSM Density", "Instant Moisture Wicking", "Zero Chemical Softeners"],
      link: "/products?category=Towels",
    },
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-20 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header with Classic Provenance Crest */}
        <div className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-14 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>National & Regional Heritage</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              Our Prides: Masterpieces of Authentic Handloom
            </h1>
            <p className="font-serif italic text-base sm:text-lg text-[#7A1B28] font-semibold">
              &ldquo;Timeless traditional weaves from the heart of Tamil Nadu.&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed max-w-2xl">
              Each piece showcased here represents a centuries-old weaving discipline protected by registered weavers societies. By bypassing intermediaries, HANDLOOM HUB preserves the living traditions of India&apos;s master artisans.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-3">
            <CornerQuoteBadge
              quote="Experience the true art of traditional handloom weaving."
              authorOrContext="Our Prides Heritage"
              variant="crest"
            />
            <CornerQuoteBadge
              quote="Every piece tells a story of heritage and craftsmanship"
              authorOrContext="Master Weaver Societies"
              variant="crest"
            />
          </div>
        </div>

        {/* 4 Pillars of Pride */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#7A1B28]/10 text-[#7A1B28] flex items-center justify-center font-bold">
              1
            </div>
            <h3 className="font-serif font-bold text-[#1A1412] text-base">
              100% Pit & Frame Looms
            </h3>
            <p className="text-xs text-[#665A50] leading-relaxed">
              Every warp and weft is manually operated with wooden shuttles, foot pedals, and hand tensioning.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#7A1B28]/10 text-[#7A1B28] flex items-center justify-center font-bold">
              2
            </div>
            <h3 className="font-serif font-bold text-[#1A1412] text-base">
              Certified Weavers Societies
            </h3>
            <p className="text-xs text-[#665A50] leading-relaxed">
              Sourced directly from authentic weaver cooperatives in Karur, Salem, Solapur, and Panipat.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#7A1B28]/10 text-[#7A1B28] flex items-center justify-center font-bold">
              3
            </div>
            <h3 className="font-serif font-bold text-[#1A1412] text-base">
              Generational Heritage
            </h3>
            <p className="text-xs text-[#665A50] leading-relaxed">
              Passed down father-to-son and mother-to-daughter for centuries, preserving complex weaving secrets.
            </p>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-2 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-[#7A1B28]/10 text-[#7A1B28] flex items-center justify-center font-bold">
              4
            </div>
            <h3 className="font-serif font-bold text-[#1A1412] text-base">
              Fair & Direct Remuneration
            </h3>
            <p className="text-xs text-[#665A50] leading-relaxed">
              100% direct bank / UPI settlement ensures every rupee earned goes directly to the weaver families.
            </p>
          </div>
        </div>

        {/* Heritage Weaves Showcase Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E5D9C9]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#7A1B28]">
                Living Heritage of Tamil Nadu & India
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412] mt-1">
                Spotlight on Our Pride Creations
              </h2>
            </div>
            <div className="inline-block">
              <CornerQuoteBadge
                quote="Handloom – A legacy woven with love."
                authorOrContext="100% Authentic"
                variant="crest"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {heritageWeaves.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#FAF7F2]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#7A1B28] text-white text-[10px] font-bold px-3 py-1 rounded-[4px] uppercase tracking-wider shadow">
                      {item.badge}
                    </div>
                    <div className="absolute bottom-3 left-3 bg-[#1A1412]/80 backdrop-blur-sm text-white text-[10px] font-medium px-2.5 py-0.5 rounded">
                      {item.region}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C5A46D] block mb-1">
                        {item.tag}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1412]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A3B32] font-normal leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-2">
                      {item.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-[11px] font-medium bg-[#FAF7F2] text-[#7A1B28] px-2.5 py-1 rounded-[4px] border border-[#E5D9C9]"
                        >
                          <CheckCircle2 className="w-3 h-3 text-[#C5A46D]" />
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pt-4 border-t border-[#E5D9C9]/50 mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#665A50] italic">
                    Direct from Weavers Society
                  </span>
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A1B28] hover:text-[#501018] group-hover:translate-x-1 transition-all"
                  >
                    <span>View Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Master Weaver Quote Card in Classical Plaque Banner */}
        <div className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-12 border-2 border-[#C5A46D]/60 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E5B869] font-bold block">
              Weaver&apos;s Creed
            </span>
            <h3 className="font-serif italic text-2xl sm:text-3xl text-white">
              &ldquo;Crafted by master weavers, passed down through generations. Every piece tells a story of heritage and craftsmanship.&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] max-w-xl mx-auto font-light leading-relaxed">
              When you choose HANDLOOM HUB, you become a patron of living heritage, directly supporting artisan families and ensuring our traditional pit looms hum with vitality.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Link
                href="/products"
                className="w-full sm:w-auto text-center px-8 py-3 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.15em] font-bold shadow-md transition-all"
              >
                Explore Collections
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto text-center px-8 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/40 rounded-[8px] text-xs uppercase tracking-[0.15em] font-bold transition-all"
              >
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
