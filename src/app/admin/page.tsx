"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Company, Product, Order, OrderStatus } from "@/types";
import {
  Lock,
  Unlock,
  Building2,
  Package,
  PlusCircle,
  Truck,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  LogOut,
  ExternalLink,
  Save,
  KeyRound,
  LayoutDashboard,
} from "lucide-react";

export default function AdminPortalPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  // Tabs: "products" | "companies" | "orders" | "password"
  const [activeTab, setActiveTab] = useState<"products" | "companies" | "orders" | "password">("products");

  // Data
  const [companies, setCompanies] = useState<Company[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Notifications
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // --- FORM STATES ---
  // Product Form
  const [productForm, setProductForm] = useState({
    companyId: "comp-kaveri-weavers",
    title: "",
    category: "Bedsheet",
    subCategory: "King Size Double Bedsheet",
    price: "",
    originalPrice: "",
    stock: "25",
    fabric: "100% Combed Cotton (220 TC)",
    loomType: "Handloom / Auto Weave",
    craftTimeDays: "4",
    artisanName: "Master Weavers Unit",
    dimensions: "108 x 108 inches",
    washCare: "Machine wash cold gentle",
    imageUrl: "",
    description: "",
  });

  // Company Form
  const [companyForm, setCompanyForm] = useState({
    name: "",
    tagline: "",
    description: "",
    city: "Karur",
    state: "Tamil Nadu",
    contactPhone: "+91 94432 10987",
    contactEmail: "contact@company.com",
    accountHolderName: "",
    bankName: "State Bank of India",
    accountNumber: "",
    ifsc: "SBIN0001000",
    upiId: "",
  });

  // Order Fulfillment Update
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newOrderStatus, setNewOrderStatus] = useState<OrderStatus>("PREPARING");
  const [carrierName, setCarrierName] = useState("India Post Speed Post");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [checkpointTitle, setCheckpointTitle] = useState("");
  const [checkpointDesc, setCheckpointDesc] = useState("");
  const [checkpointLocation, setCheckpointLocation] = useState("");

  // Change Password Form
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");

  useEffect(() => {
    const session = sessionStorage.getItem("sri_traders_admin_session");
    if (session === "authenticated") {
      setIsAuthenticated(true);
      fetchData();
    }
  }, []);

  const fetchData = async () => {
    setLoadingData(true);
    try {
      const [compRes, prodRes, ordRes] = await Promise.all([
        fetch("/api/companies?scope=admin"),
        fetch("/api/products?scope=admin"),
        fetch("/api/orders"),
      ]);
      const compData = await compRes.json();
      const prodData = await prodRes.json();
      const ordData = await ordRes.json();

      if (compData.success) setCompanies(compData.companies);
      if (prodData.success) setProducts(prodData.products);
      if (ordData.success) setOrders(ordData.orders);
    } catch (e) {
      console.error("Failed to load admin data", e);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", password: passwordInput.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem("sri_traders_admin_session", "authenticated");
        fetchData();
      } else {
        setLoginError(data.message || "Invalid password");
      }
    } catch (e) {
      setLoginError("Login connection error");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("sri_traders_admin_session");
    setPasswordInput("");
  };

  const handleUploadProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetComp = companies.find((c) => c.id === productForm.companyId) || companies[0];

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: targetComp.id,
          companyName: targetComp.name,
          companyUpiId: targetComp.bankDetails.upiId,
          companyBankName: targetComp.bankDetails.bankName,
          title: productForm.title,
          category: productForm.category,
          subCategory: productForm.subCategory,
          price: Number(productForm.price),
          originalPrice: Number(productForm.originalPrice || productForm.price),
          stock: Number(productForm.stock),
          images: [
            productForm.imageUrl ||
              (productForm.category === "Bedsheet"
                ? "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                : productForm.category === "Towels"
                ? "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                : "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"),
          ],
          description: productForm.description,
          weaveDetails: {
            fabric: productForm.fabric,
            loomType: productForm.loomType,
            craftTimeDays: Number(productForm.craftTimeDays),
            originState: targetComp.state,
            giCertified: true,
            artisanName: productForm.artisanName,
          },
          dimensions: productForm.dimensions,
          washCare: productForm.washCare,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "success", text: `Product "${productForm.title}" uploaded successfully!` });
        setProductForm({
          ...productForm,
          title: "",
          price: "",
          originalPrice: "",
          imageUrl: "",
          description: "",
        });
        fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err) {
      setStatusMsg({ type: "error", text: "Failed to upload product" });
    }
  };

  const handleUploadCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: companyForm.name,
          tagline: companyForm.tagline,
          description: companyForm.description,
          city: companyForm.city,
          state: companyForm.state,
          contactPhone: companyForm.contactPhone,
          contactEmail: companyForm.contactEmail,
          bankDetails: {
            accountHolderName: companyForm.accountHolderName || companyForm.name,
            bankName: companyForm.bankName,
            accountNumber: companyForm.accountNumber,
            ifsc: companyForm.ifsc,
            upiId: companyForm.upiId,
          },
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "success", text: `Company "${companyForm.name}" registered with direct UPI routing!` });
        setCompanyForm({
          name: "",
          tagline: "",
          description: "",
          city: "Karur",
          state: "Tamil Nadu",
          contactPhone: "+91 ",
          contactEmail: "",
          accountHolderName: "",
          bankName: "State Bank of India",
          accountNumber: "",
          ifsc: "SBIN0001000",
          upiId: "",
        });
        fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err) {
      setStatusMsg({ type: "error", text: "Failed to add company" });
    }
  };

  const handleUpdateOrderStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    try {
      const payload: any = {
        status: newOrderStatus,
        timelineEvent: {
          title: checkpointTitle || `Status updated to ${newOrderStatus.replace(/_/g, " ")}`,
          description: checkpointDesc || `Consignment checkpoint recorded by Guild Administrator.`,
          location: checkpointLocation || "Karur Hub",
        },
      };

      if (trackingNumber.trim()) {
        payload.shippingUpdates = {
          carrier: carrierName,
          trackingNumber: trackingNumber.trim(),
          trackingUrl: carrierName.toLowerCase().includes("india post")
            ? "https://www.indiapost.gov.in/"
            : "https://www.bluedart.com/",
        };
      }

      const res = await fetch(`/api/orders/${selectedOrder.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "success", text: `Order #${selectedOrder.id} tracking checkpoint saved!` });
        setSelectedOrder(null);
        setCheckpointTitle("");
        setCheckpointDesc("");
        setTrackingNumber("");
        fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      }
    } catch (err) {
      setStatusMsg({ type: "error", text: "Failed to update order tracking" });
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "change_password", password: oldPass, newPassword: newPass }),
      });
      const data = await res.json();
      if (data.success) {
        setStatusMsg({ type: "success", text: "Admin master password updated successfully!" });
        setOldPass("");
        setNewPass("");
        setTimeout(() => setStatusMsg(null), 4000);
      } else {
        setStatusMsg({ type: "error", text: data.message || "Failed to change password" });
      }
    } catch (err) {
      setStatusMsg({ type: "error", text: "Error changing password" });
    }
  };

  // --- LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8]">
        <div className="w-full max-w-md bg-[#FFFFFF] rounded-[8px] p-8 border border-[#E5D9C9] shadow-sm space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#332B27] text-[#C5A46D] rounded-[8px] flex items-center justify-center mx-auto shadow-sm">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#332B27]">HANDLOOM HUB Admin</h1>
            <p className="text-xs text-[#665A50] font-light">
              Enter master credentials to access the central management console
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#332B27] block">Master Password</label>
              <input
                type="password"
                required
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[6px] flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-sm flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>Unlock Admin Portal</span>
                </>
              )}
            </button>
          </form>

          <div className="bg-[#FAF7F1] p-3 rounded-[6px] border border-[#E5D9C9] text-center">
            <span className="text-[10px] uppercase tracking-wider text-[#665A50] block font-light">Default Master Key:</span>
            <code className="text-xs font-mono font-bold text-[#722F37] bg-white px-2 py-0.5 rounded border border-[#E5D9C9] mt-1 inline-block select-all">
              admin123
            </code>
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED DASHBOARD (Sidebar #332B27, Workspace #F7F2E8, Cards #FFFFFF) ---
  return (
    <div className="min-h-screen bg-[#F7F2E8] flex flex-col md:flex-row">
      {/* Sidebar: Exactly #332B27 with #F7F2E8 text and #722F37 active menu */}
      <aside className="w-full md:w-64 bg-[#332B27] text-[#F7F2E8] p-6 space-y-8 shrink-0 border-r border-[#433A35]">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-bold tracking-tight text-white">
              HANDLOOM HUB
            </span>
            <span className="text-[9px] font-sans tracking-[0.2em] text-[#C5A46D] uppercase">
              TANTU
            </span>
          </div>
          <p className="text-[10px] text-[#A99C94] uppercase tracking-wider mt-1 font-light">
            Central Admin Workspace
          </p>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          <button
            onClick={() => setActiveTab("products")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
              activeTab === "products"
                ? "bg-[#722F37] text-white shadow-sm"
                : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
            }`}
          >
            <Package className="w-4 h-4 text-[#C5A46D]" />
            <span>Products ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("companies")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
              activeTab === "companies"
                ? "bg-[#722F37] text-white shadow-sm"
                : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
            }`}
          >
            <Building2 className="w-4 h-4 text-[#C5A46D]" />
            <span>Companies ({companies.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
              activeTab === "orders"
                ? "bg-[#722F37] text-white shadow-sm"
                : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
            }`}
          >
            <Truck className="w-4 h-4 text-[#C5A46D]" />
            <span>Orders & Track ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("password")}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
              activeTab === "password"
                ? "bg-[#722F37] text-white shadow-sm"
                : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
            }`}
          >
            <KeyRound className="w-4 h-4 text-[#C5A46D]" />
            <span>Master Password</span>
          </button>
        </nav>

        {/* Bottom Actions */}
        <div className="pt-8 border-t border-[#433A35] space-y-3">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between text-xs text-[#E8DDCC] hover:text-white py-1.5 font-light"
          >
            <span>Live Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between text-xs text-red-300 hover:text-red-100 py-1.5 font-medium"
          >
            <span>Lock Console</span>
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Workspace Area (Ivory #F7F2E8, Cards #FFFFFF) */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 max-w-7xl">
        {/* Workspace Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5D9C9]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#722F37] block">
              Direct Intermediate Control
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27]">
              {activeTab === "products" && "Upload & Manage Products"}
              {activeTab === "companies" && "Participating Companies & Bank Accounts"}
              {activeTab === "orders" && "Consignment Orders & Checkpoints"}
              {activeTab === "password" && "Security Configuration"}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#665A50]">Managing:</span>
            <span className="font-bold text-[#332B27] bg-[#FFFFFF] px-2.5 py-1 rounded-[4px] border border-[#E5D9C9]">
              Kaveri • Mayil • Deccan • Vedic Crafts
            </span>
          </div>
        </div>

        {/* Global Notification */}
        {statusMsg && (
          <div
            className={`p-3.5 rounded-[6px] text-xs font-medium flex items-center gap-2 ${
              statusMsg.type === "success"
                ? "bg-[#254C3A]/10 text-[#254C3A] border border-[#254C3A]/30"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* TAB 1: UPLOAD & MANAGE PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-8">
            {/* Upload Product Card */}
            <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6">
              <div className="border-b border-[#E5D9C9] pb-3">
                <h3 className="font-serif text-base font-bold text-[#332B27]">
                  Add New Textile Product
                </h3>
                <p className="text-xs text-[#665A50] font-light">
                  Specify category (Bedsheet, Towels, Floor mat) and assign to a participating weavers society.
                </p>
              </div>

              <form onSubmit={handleUploadProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Weaving Company *</label>
                    <select
                      value={productForm.companyId}
                      onChange={(e) => setProductForm({ ...productForm, companyId: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    >
                      {companies.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.bankDetails.upiId})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Category *</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    >
                      <option value="Bedsheet">Bedsheet</option>
                      <option value="Towels">Towels</option>
                      <option value="Floor mat">Floor mat</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Sub-Category</label>
                    <input
                      type="text"
                      placeholder="e.g. King Size Double Bedsheet"
                      value={productForm.subCategory}
                      onChange={(e) => setProductForm({ ...productForm, subCategory: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-3">
                    <label className="text-xs font-semibold text-[#332B27]">Product Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 100% Pure Cotton King Size Bedsheet with 2 Pillow Covers"
                      value={productForm.title}
                      onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Selling Price (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="1299"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Original MRP (₹)</label>
                    <input
                      type="number"
                      placeholder="1899"
                      value={productForm.originalPrice}
                      onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Stock Units *</label>
                    <input
                      type="number"
                      required
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Dimensions</label>
                    <input
                      type="text"
                      placeholder="e.g. 108 x 108 inches"
                      value={productForm.dimensions}
                      onChange={(e) => setProductForm({ ...productForm, dimensions: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Material / Weave</label>
                    <input
                      type="text"
                      placeholder="e.g. 100% Combed Cotton / 600 GSM"
                      value={productForm.fabric}
                      onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Image URL (Unsplash or Photo Link)</label>
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      value={productForm.imageUrl}
                      onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-3">
                    <label className="text-xs font-semibold text-[#332B27]">Textile Description</label>
                    <textarea
                      rows={2}
                      placeholder="Enter fabric characteristics, yarn quality..."
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4 text-[#C5A46D]" />
                    <span>Upload & Publish Textile</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Products Table */}
            <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm">
              <div className="p-4 bg-[#FAF7F1] border-b border-[#E5D9C9]">
                <h3 className="font-serif text-sm font-bold text-[#332B27]">
                  Active Products Catalog ({products.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F2E8] border-b border-[#E5D9C9] text-[#665A50] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3">Product Title</th>
                      <th className="p-3">Company</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Direct UPI VPA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5D9C9]/50">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF7F1]">
                        <td className="p-3 font-semibold text-[#332B27] max-w-xs truncate">
                          {p.title}
                        </td>
                        <td className="p-3 text-[#665A50] font-medium">{p.companyName}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] font-semibold border border-[#E5D9C9]">
                            {p.category}
                          </span>
                        </td>
                        <td className="p-3 font-bold text-[#722F37]">₹{p.price.toLocaleString("en-IN")}</td>
                        <td className="p-3 text-[#665A50]">{p.stock} units</td>
                        <td className="p-3 font-mono text-xs text-[#332B27]">{p.companyUpiId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANIES & DIRECT UPI SETTLEMENT */}
        {activeTab === "companies" && (
          <div className="space-y-8">
            {/* Add Company Form */}
            <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6">
              <div className="border-b border-[#E5D9C9] pb-3">
                <h3 className="font-serif text-base font-bold text-[#332B27]">
                  Register Weaving Company
                </h3>
                <p className="text-xs text-[#665A50] font-light">
                  Add new partner company with official bank details for direct UPI routing.
                </p>
              </div>

              <form onSubmit={handleUploadCompany} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Company Legal Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kaveri Handloom Weavers Society..."
                      value={companyForm.name}
                      onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Tagline / Specialization</label>
                    <input
                      type="text"
                      placeholder="e.g. Master Jacquard Weaves"
                      value={companyForm.tagline}
                      onChange={(e) => setCompanyForm({ ...companyForm, tagline: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">City / State</label>
                    <input
                      type="text"
                      placeholder="Salem, Tamil Nadu"
                      value={companyForm.city}
                      onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-3 pt-2 border-t border-[#E5D9C9]">
                    <span className="text-xs font-bold text-[#722F37] uppercase tracking-wider block">
                      Direct Bank & UPI Payment Routing Details
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Company UPI ID (VPA) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. kaveriweavers@sbi"
                      value={companyForm.upiId}
                      onChange={(e) => setCompanyForm({ ...companyForm, upiId: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-mono font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Bank Name & Branch *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. State Bank of India, Karur"
                      value={companyForm.bankName}
                      onChange={(e) => setCompanyForm({ ...companyForm, bankName: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Account Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 50200084120934"
                      value={companyForm.accountNumber}
                      onChange={(e) => setCompanyForm({ ...companyForm, accountNumber: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">IFSC Code *</label>
                    <input
                      type="text"
                      required
                      placeholder="HDFC0000412"
                      value={companyForm.ifsc}
                      onChange={(e) => setCompanyForm({ ...companyForm, ifsc: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-mono uppercase"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Account Holder Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Kaveri Handloom Weavers Society"
                      value={companyForm.accountHolderName}
                      onChange={(e) => setCompanyForm({ ...companyForm, accountHolderName: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#332B27]">Contact Phone</label>
                    <input
                      type="text"
                      value={companyForm.contactPhone}
                      onChange={(e) => setCompanyForm({ ...companyForm, contactPhone: e.target.value })}
                      className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
                  >
                    <Save className="w-4 h-4 text-[#C5A46D]" />
                    <span>Save & Onboard Company</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Existing Companies Table */}
            <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm">
              <div className="p-4 bg-[#FAF7F1] border-b border-[#E5D9C9]">
                <h3 className="font-serif text-sm font-bold text-[#332B27]">
                  Registered Weaving Houses ({companies.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F7F2E8] border-b border-[#E5D9C9] text-[#665A50] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="p-3">Company Name</th>
                      <th className="p-3">Direct UPI VPA</th>
                      <th className="p-3">Bank Name</th>
                      <th className="p-3">Account Number</th>
                      <th className="p-3">IFSC</th>
                      <th className="p-3">Cluster</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5D9C9]/50">
                    {companies.map((c) => (
                      <tr key={c.id} className="hover:bg-[#FAF7F1]">
                        <td className="p-3 font-bold text-[#332B27]">
                          {c.name}
                          {(c.id === "comp-kaveri-weavers" || c.name.toLowerCase().includes("kaveri")) && (
                            <span className="ml-2 text-[9px] uppercase tracking-wider bg-[#722F37] text-white px-1.5 py-0.5 rounded font-semibold">
                              Hub
                            </span>
                          )}
                        </td>
                        <td className="p-3 font-mono font-bold text-[#722F37]">{c.bankDetails.upiId}</td>
                        <td className="p-3 text-[#665A50]">{c.bankDetails.bankName}</td>
                        <td className="p-3 font-mono text-[#332B27]">{c.bankDetails.accountNumber}</td>
                        <td className="p-3 font-mono text-[#665A50]">{c.bankDetails.ifsc}</td>
                        <td className="p-3 text-[#665A50]">{c.city}, {c.state}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS & LIVE TRACKING CHECKPOINTS */}
        {activeTab === "orders" && (
          <div className="space-y-8">
            <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm">
              <div className="p-4 bg-[#FAF7F1] border-b border-[#E5D9C9] flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#332B27]">
                    Consignment Orders & Dispatch Log ({orders.length})
                  </h3>
                  <p className="text-xs text-[#665A50] font-light">
                    Update checkpoints and tracking AWB numbers for customer visibility.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#E5D9C9]/50">
                {orders.map((ord) => (
                  <div key={ord.id} className="p-5 space-y-3 hover:bg-[#FAF7F1] transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-xs text-[#332B27]">{ord.id}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#254C3A]/10 text-[#254C3A]">
                          UPI: {ord.payment.status}
                        </span>
                        <span className="text-xs text-[#665A50] font-mono">
                          Ref: {ord.payment.transactionRef || "Verified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] border border-[#E5D9C9]">
                          {ord.status.replace(/_/g, " ")}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedOrder(ord);
                            setNewOrderStatus(ord.status);
                            setCarrierName(ord.shipping.carrier);
                            setTrackingNumber(ord.shipping.trackingNumber);
                          }}
                          className="px-3 py-1 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold flex items-center gap-1 shadow-sm"
                        >
                          <Truck className="w-3.5 h-3.5 text-[#C5A46D]" />
                          <span>Update Checkpoint</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Beneficiary House</span>
                        <p className="font-bold text-[#332B27]">{ord.companyName}</p>
                        <p className="font-mono text-[#722F37] text-[11px]">{ord.payment.upiId}</p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Customer</span>
                        <p className="font-bold text-[#332B27]">{ord.customer.name} ({ord.customer.phone})</p>
                        <p className="text-[#665A50] truncate">{ord.customer.city}, {ord.customer.state}</p>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Consignment AWB</span>
                        <p className="font-medium text-[#332B27]">{ord.shipping.carrier}</p>
                        <p className="font-mono text-[#665A50] text-[11px]">{ord.shipping.trackingNumber}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal to update tracking */}
            {selectedOrder && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332B27]/70 backdrop-blur-sm animate-fadeIn">
                <div className="bg-[#FFFFFF] rounded-[8px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 border border-[#E5D9C9] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-[#E5D9C9] pb-3">
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#332B27]">
                        Update Order #{selectedOrder.id}
                      </h3>
                      <p className="text-xs text-[#665A50]">Live updates immediately reflect on customer tracking</p>
                    </div>
                    <button
                      onClick={() => setSelectedOrder(null)}
                      className="text-[#665A50] hover:text-[#332B27] text-sm font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleUpdateOrderStatus} className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#332B27] block">Fulfillment Stage:</label>
                      <select
                        value={newOrderStatus}
                        onChange={(e) => setNewOrderStatus(e.target.value as OrderStatus)}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-semibold"
                      >
                        <option value="PAYMENT_CONFIRMED">Payment Confirmed</option>
                        <option value="PREPARING">Preparing & Quality Check</option>
                        <option value="DISPATCHED">Dispatched with Courier</option>
                        <option value="IN_TRANSIT">In Transit (Hub Checkpoint)</option>
                        <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                        <option value="DELIVERED">Delivered</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Courier Carrier:</label>
                        <input
                          type="text"
                          value={carrierName}
                          onChange={(e) => setCarrierName(e.target.value)}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Consignment / AWB No:</label>
                        <input
                          type="text"
                          value={trackingNumber}
                          onChange={(e) => setTrackingNumber(e.target.value)}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#332B27] block">Checkpoint Title:</label>
                      <input
                        type="text"
                        placeholder="e.g. Dispatched from Karur Logistics Hub"
                        value={checkpointTitle}
                        onChange={(e) => setCheckpointTitle(e.target.value)}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#332B27] block">Checkpoint Description:</label>
                      <textarea
                        rows={2}
                        placeholder="e.g. Package handed to India Post Speed Post."
                        value={checkpointDesc}
                        onChange={(e) => setCheckpointDesc(e.target.value)}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                        className="px-4 py-2 bg-[#F7F2E8] text-[#332B27] rounded-[6px] text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold shadow-sm"
                      >
                        Save Checkpoint
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CHANGE ADMIN PASSWORD */}
        {activeTab === "password" && (
          <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5 max-w-md">
            <div className="border-b border-[#E5D9C9] pb-3">
              <h3 className="font-serif text-base font-bold text-[#332B27] flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#722F37]" />
                <span>Change Master Password</span>
              </h3>
              <p className="text-xs text-[#665A50] font-light">
                Update the security key for the Society Admin Portal.
              </p>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#332B27] block">Current Password *</label>
                <input
                  type="password"
                  required
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#332B27] block">New Password *</label>
                <input
                  type="password"
                  required
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
