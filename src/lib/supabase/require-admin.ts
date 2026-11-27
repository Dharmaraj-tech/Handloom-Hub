
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = createClient();

  // 1. Verify the Supabase login session
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, message: "Not authenticated" },
        { status: 401 }
      ),
    };
  }

  // 2. Verify that the logged-in user is an admin
  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    console.error("Admin verification error:", adminError);

    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, message: "Unable to verify admin access" },
        { status: 500 }
      ),
    };
  }

  if (!admin) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        { success: false, message: "Admin access denied" },
        { status: 403 }
      ),
    };
  }

  // 3. Return the verified Supabase client and user
  return {
    authorized: true as const,
    supabase,
    user,
  };
}
