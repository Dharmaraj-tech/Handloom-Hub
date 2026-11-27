import React from "react";
import { Award, ShieldCheck, Sparkles } from "lucide-react";

interface ClassicQuoteProps {
  quote: string;
  context?: string;
  variant?: "plaque" | "crest" | "ribbon" | "minimal";
  className?: string;
}

export default function CornerQuoteBadge({
  quote,
  authorOrContext,
  variant = "plaque",
  className = "",
}: {
  quote: string;
  authorOrContext?: string;
  position?: string;
  variant?: "seal" | "ribbon" | "parchment" | "subtle" | "plaque" | "crest";
  className?: string;
}) {
  const context = authorOrContext;

  // 1. Crest / Wax Seal Style (Circular or pill with gold rim)
  if (variant === "seal" || variant === "crest") {
    return (
      <div
        className={`inline-flex max-w-full items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2 bg-[#FFFDF9] border border-[#C5A46D] rounded-2xl sm:rounded-full shadow-[0_2px_12px_rgba(197,164,109,0.18)] ${className}`}
      >
        <span className="w-6 h-6 rounded-full bg-[#801824] text-[#E5B869] flex items-center justify-center shrink-0 border border-[#E5B869]/40 shadow-sm">
          <Award className="w-3.5 h-3.5" />
        </span>
        <div className="flex flex-col text-left min-w-0">
          <span className="font-serif italic text-xs font-semibold text-[#1A1412] leading-tight">
            &ldquo;{quote}&rdquo;
          </span>
          {context && (
            <span className="text-[9px] uppercase tracking-[0.18em] text-[#801824] font-bold mt-0.5">
              {context}
            </span>
          )}
        </div>
      </div>
    );
  }

  // 2. Archival Ribbon Style (Classic gold-bordered ribbon)
  if (variant === "ribbon") {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FAF6EE] border-y border-[#C5A46D] text-[#1A1412] shadow-sm ${className}`}
      >
        <span className="text-[#801824] text-xs font-serif">✦</span>
        <span className="font-serif italic text-xs font-medium text-[#2E2420]">
          &ldquo;{quote}&rdquo;
        </span>
        {context && (
          <>
            <span className="w-1 h-1 rounded-full bg-[#C5A46D]"></span>
            <span className="text-[9px] uppercase tracking-[0.16em] text-[#801824] font-bold">
              {context}
            </span>
          </>
        )}
        <span className="text-[#801824] text-xs font-serif">✦</span>
      </div>
    );
  }

  // 3. Subtle Heritage Callout
  if (variant === "subtle") {
    return (
      <div className={`inline-flex items-center gap-2 text-xs text-[#4A3B32] ${className}`}>
        <span className="text-[#801824] font-serif text-sm">❧</span>
        <span className="font-serif italic font-medium">&ldquo;{quote}&rdquo;</span>
        {context && (
          <span className="text-[9.5px] uppercase tracking-wider text-[#801824] font-bold">
            — {context}
          </span>
        )}
      </div>
    );
  }

  // 4. Default: Classic Gold-Leaf Plaque (Timeless Luxury)
  return (
    <div
      className={`relative bg-[#FFFDF9] border border-[#D4C3A3] rounded-[6px] p-3.5 sm:p-4 shadow-[0_4px_16px_rgba(43,24,16,0.06)] overflow-hidden ${className}`}
    >
      {/* Delicate inner hairline frame */}
      <div className="absolute inset-1 border border-[#E8DDCC] pointer-events-none rounded-[4px]" />

      <div className="relative z-10 flex items-start gap-2.5">
        <span className="text-[#801824] text-xl leading-none font-serif select-none mt-0.5">
          &ldquo;
        </span>
        <div className="flex-1">
          <p className="font-serif italic text-xs sm:text-sm text-[#241A16] font-medium leading-relaxed">
            {quote}&rdquo;
          </p>
          {context && (
            <div className="flex items-center gap-2 mt-2 pt-1.5 border-t border-[#E5D9C9]/60">
              <span className="w-3 h-[1px] bg-[#C5A46D]"></span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#801824] font-bold">
                {context}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
