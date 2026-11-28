import "server-only";
import { createClient } from "@/lib/supabase/server";
import { Company, Product } from "@/types";

const DEFAULT_COMPANY_LOGO = "/logo.jpg";
const DEFAULT_COMPANY_BANNER = "/handloom-sketch.jpg";

function mapPublicCompany(row: any): Company {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug || row.id,
    tagline: row.tagline || "Authentic Handloom Crafts",
    description: row.description || "",
    state: row.state || "",
    city: row.city || "",
    registeredYear: Number(row.registered_year || 0),
    artisanCount: Number(row.artisan_count || 0),
    rating: Number(row.rating || 0),
    reviewCount: Number(row.review_count || 0),
    verified: Boolean(row.verified),
    logo: row.logo || DEFAULT_COMPANY_LOGO,
    bannerImage: row.banner_image || DEFAULT_COMPANY_BANNER,
    specialties: Array.isArray(row.specialties) ? row.specialties : [],
    bankDetails: {
      accountHolderName: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upiId: "",
      merchantCode: "",
    },
    contactPhone: row.contact_phone || "",
    contactEmail: row.contact_email || "",
    address: row.address || "",
  };
}

function mapPublicProduct(row: any): Product {
  const rawCompany = Array.isArray(row.companies) ? row.companies[0] : row.companies;
  const company = rawCompany && typeof rawCompany === "object" ? rawCompany : {};
  const weave =
    row.weave_details && typeof row.weave_details === "object"
      ? row.weave_details
      : {};
  const validImages = Array.isArray(row.images)
    ? row.images.filter((img: unknown): img is string => typeof img === "string" && Boolean(img.trim()))
    : [];

  return {
    id: row.id,
    companyId: row.company_id,
    companyName: company.name || "",
    companyUpiId: "",
    companyBankName: "",
    title: row.title,
    category: row.category,
    subCategory: row.sub_category || "",
    price: Number(row.price),
    originalPrice: Number(row.original_price ?? row.price),
    discountPercentage: Number(row.discount_percentage || 0),
    stock: Number(row.stock || 0),
    images: validImages.length > 0 ? validImages : [DEFAULT_COMPANY_BANNER],
    description: row.description || "",
    weaveDetails: {
      fabric: weave.fabric || "100% Pure Handloom",
      loomType: weave.loomType || "Traditional Handloom",
      craftTimeDays: Number(weave.craftTimeDays || 0),
      originState: weave.originState || "",
      giCertified: Boolean(weave.giCertified),
      artisanName: weave.artisanName || "",
      zariType: weave.zariType || "",
    },
    dimensions: row.dimensions || "",
    washCare: row.wash_care || "",
    featured: Boolean(row.featured),
    isActive: row.is_active ?? true,
    createdAt: row.created_at || "",
  };
}

/**
 * Fetch all public companies from Supabase ordered newest-first.
 */
export async function getPublicCompanies(): Promise<Company[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("companies")
      .select("*")
      .or("is_active.eq.true,is_active.is.null")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getPublicCompanies error:", error);
      return [];
    }

    return (data || []).map(mapPublicCompany);
  } catch (error) {
    console.error("getPublicCompanies exception:", error);
    return [];
  }
}

/**
 * Fetch a single public company by ID or slug from Supabase.
 */
export async function getPublicCompanyById(
  idOrSlug: string
): Promise<Company | null> {
  try {
    const supabase = createClient();

    const { data: byId, error: idError } = await supabase
      .from("companies")
      .select("*")
      .eq("id", idOrSlug)
      .or("is_active.eq.true,is_active.is.null")
      .maybeSingle();

    if (idError) {
      console.error("getPublicCompanyById (id) error:", idError);
      return null;
    }

    if (byId) {
      return mapPublicCompany(byId);
    }

    const { data: bySlug, error: slugError } = await supabase
      .from("companies")
      .select("*")
      .eq("slug", idOrSlug)
      .or("is_active.eq.true,is_active.is.null")
      .maybeSingle();

    if (slugError) {
      console.error("getPublicCompanyById (slug) error:", slugError);
      return null;
    }

    return bySlug ? mapPublicCompany(bySlug) : null;
  } catch (error) {
    console.error("getPublicCompanyById exception:", error);
    return null;
  }
}

/**
 * Fetch public products from Supabase, optionally filtered by companyId.
 */
export async function getPublicProducts(options?: {
  companyId?: string;
}): Promise<Product[]> {
  try {
    const supabase = createClient();
    let query = supabase
      .from("products")
      .select("*, companies(name)")
      .or("is_active.eq.true,is_active.is.null")
      .order("created_at", { ascending: false });

    if (options?.companyId) {
      query = query.eq("company_id", options.companyId);
    }

    const { data, error } = await query;

    if (error) {
      console.error("getPublicProducts error:", error);
      return [];
    }

    return (data || []).map(mapPublicProduct);
  } catch (error) {
    console.error("getPublicProducts exception:", error);
    return [];
  }
}
