import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const CONFIG_PATH = path.join(process.cwd(), "data", "admin-config.json");

function getAdminPassword(): string {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const data = JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
      return data.password || "admin@sritraders";
    }
  } catch (e) {
    console.error("Error reading admin config", e);
  }
  return "admin@sritraders";
}

function setAdminPassword(newPassword: string): void {
  try {
    const dir = path.dirname(CONFIG_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CONFIG_PATH, JSON.stringify({ password: newPassword }, null, 2), "utf8");
  } catch (e) {
    console.error("Error saving admin config", e);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, password, newPassword } = body;

    const currentPass = getAdminPassword();

    if (action === "verify") {
      if (password === currentPass) {
        return NextResponse.json({ success: true, message: "Authorized" });
      }
      return NextResponse.json({ success: false, message: "Incorrect admin password" }, { status: 401 });
    }

    if (action === "change_password") {
      if (password !== currentPass) {
        return NextResponse.json({ success: false, message: "Current password is wrong" }, { status: 401 });
      }
      if (!newPassword || newPassword.length < 4) {
        return NextResponse.json({ success: false, message: "Password must be at least 4 characters" }, { status: 400 });
      }
      setAdminPassword(newPassword);
      return NextResponse.json({ success: true, message: "Admin password updated successfully" });
    }

    return NextResponse.json({ success: false, message: "Invalid action" }, { status: 400 });
  } catch (e) {
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
