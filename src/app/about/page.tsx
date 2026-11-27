import React from "react";
import Link from "next/link";
import CornerQuoteBadge from "@/components/CornerQuoteBadge";
import {
  ShieldCheck,
  Heart,
  Award,
  Users,
  Compass,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export const metadata = {
  title: "About Us | HANDLOOM HUB",
  description:
    "100% Authentic Handloom products Direct from Weavers Society. Preserving centuries of weaving heritage in every thread.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2] min-h-screen py-12 sm:py-20 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Section with Classical Provenance Plaque */}
        <div className="bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-14 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7A1B28]/10 border border-[#7A1B28]/20 text-[#7A1B28] text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Direct From Weavers Society</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1412] leading-tight">
              About HANDLOOM HUB
            </h1>

            <p className="font-serif italic text-lg sm:text-xl text-[#7A1B28] font-semibold">
              &ldquo;Preserving centuries of weaving heritage in every thread.&rdquo;
            </p>

            <p className="text-sm sm:text-base text-[#4A3B32] font-normal leading-relaxed">
              HANDLOOM HUB was founded with one unwavering purpose: to bridge the generational master weavers of India directly with patrons who value genuine artistry, pure natural fibers, and ethical provenance.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-3">
            <CornerQuoteBadge
              quote="Handloom – A legacy woven with love."
              authorOrContext="HANDLOOM HUB Mission"
              variant="crest"
            />
            <CornerQuoteBadge
              quote="Crafted by master weavers, passed down through generations."
              authorOrContext="Direct Weavers Guild"
              variant="crest"
            />
          </div>
        </div>

        {/* Feature Section: The Anatomy of Authentic Handloom with User's Sketch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-[#FFFFFF] rounded-[10px] border border-[#E5D9C9] p-6 sm:p-12 shadow-sm">
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-sm rounded-[10px] overflow-hidden border-2 border-[#C5A46D] shadow-md bg-[#FAF7F2] p-4 text-center">
              <img
                src="/handloom-sketch.jpg"
                alt="Traditional Handloom Loom Sketch"
                className="w-full h-auto object-contain rounded-[6px]"
              />
              <span className="text-[11px] uppercase tracking-wider font-bold text-[#7A1B28] block mt-3">
                Traditional Wooden Fly-Shuttle Pit Loom
              </span>
              <span className="text-[10px] text-[#665A50] italic block mt-0.5">
                The eternal soul of South Indian textile craft
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="inline-block">
              <CornerQuoteBadge
                quote="Timeless traditional weaves from the heart of Tamil Nadu."
                authorOrContext="Authentic Looms"
                variant="crest"
              />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412]">
              Traditional Products Woven on a Handloom for Generations
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              Unlike industrial power mills that slice through threads with mechanical haste, an authentic handloom operates at the human rhythm of breath and heartbeat. The weaver hand-tensions the warp, passes the wooden shuttle across the shed, and packs each weft with a rhythmic tap of the reed.
            </p>
            <p className="text-xs sm:text-sm text-[#4A3B32] leading-relaxed">
              This creates textiles with subtle organic variations, unmatched breathability, and extraordinary durability that machine looms simply cannot replicate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-[#FAF7F2] rounded-[6px] border border-[#E5D9C9] text-xs">
                <span className="font-bold text-[#7A1B28] block mb-0.5">Zero Power Dependency</span>
                <span className="text-[#665A50]">100% human-operated manual pit and frame looms with zero carbon footprint.</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-[6px] border border-[#E5D9C9] text-xs">
                <span className="font-bold text-[#7A1B28] block mb-0.5">Direct UPI Settlements</span>
                <span className="text-[#665A50]">Payments route immediately to registered weaver society bank accounts.</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Supported Weaving Clusters */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#7A1B28]">
              Artisan Roots
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1412]">
              The Four Historic Weaving Clusters We Support
            </h2>
            <div className="w-16 h-1 bg-[#C5A46D] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#7A1B28] uppercase tracking-wider">Cluster 01</span>
                <span className="text-[10px] bg-[#FAF7F2] border border-[#E5D9C9] px-2 py-0.5 rounded font-semibold text-[#1A1412]">Tamil Nadu</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">Karur Cluster</h3>
              <p className="text-xs text-[#665A50] leading-relaxed">
                Specializing in wide-width cotton double bedsheets, durable yarn-dyed kitchen weaves, and hand-tufted floor furnishings. Over 140 artisan families.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#7A1B28] uppercase tracking-wider">Cluster 02</span>
                <span className="text-[10px] bg-[#FAF7F2] border border-[#E5D9C9] px-2 py-0.5 rounded font-semibold text-[#1A1412]">Tamil Nadu</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">Salem Cluster</h3>
              <p className="text-xs text-[#665A50] leading-relaxed">
                Celebrated for punch-card jacquard borders, pure cotton dhotis, and yarn-dyed striped bath towels. Home to 95 master weaving households.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#7A1B28] uppercase tracking-wider">Cluster 03</span>
                <span className="text-[10px] bg-[#FAF7F2] border border-[#E5D9C9] px-2 py-0.5 rounded font-semibold text-[#1A1412]">Maharashtra</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">Solapur Cluster</h3>
              <p className="text-xs text-[#665A50] leading-relaxed">
                World-famous for GI-tagged chaddars, sateen weave stripe bedsheets, and quick-dry honeycomb waffle towels. 80 skilled artisan weavers.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] space-y-3 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#7A1B28] uppercase tracking-wider">Cluster 04</span>
                <span className="text-[10px] bg-[#FAF7F2] border border-[#E5D9C9] px-2 py-0.5 rounded font-semibold text-[#1A1412]">Haryana</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1412]">Panipat Cluster</h3>
              <p className="text-xs text-[#665A50] leading-relaxed">
                Heavy GSM plush hospitality terry towels, traditional block-printed linens, and high-density cotton runners. 110 artisan weavers.
              </p>
            </div>
          </div>
        </div>

        {/* Ethical Promise Card */}
        <div className="bg-[#241A16] text-[#FAF5EB] rounded-[10px] p-6 sm:p-14 border-2 border-[#C5A46D]/60 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#E5B869] font-bold block">
              Our Ethical Promise
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              &ldquo;Experience the true art of traditional handloom weaving.&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-[#E8DDCC] leading-relaxed max-w-xl mx-auto">
              Every order placed on HANDLOOM HUB directly funds fair wages, threads, and livelihood security for our weavers societies. No middlemen taking unfair cuts.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#7A1B28] hover:bg-[#60141F] text-white border border-[#E5B869] rounded-[8px] text-xs uppercase tracking-[0.15em] font-bold shadow-md transition-all flex items-center justify-center gap-2"
              >
                <span>Browse Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/companies"
                className="w-full sm:w-auto text-center px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/40 rounded-[8px] text-xs uppercase tracking-[0.15em] font-bold transition-all"
              >
                View Suppliers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
