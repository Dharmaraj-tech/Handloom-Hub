"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminEnquiriesRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin?tab=enquiries");
  }, [router]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8]">
      <div className="text-sm text-[#665A50]">
        Opening Customer Enquiries in Admin Workspace...
      </div>
    </div>
  );
}
