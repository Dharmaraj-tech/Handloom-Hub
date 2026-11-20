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
  Edit,
  Save,
  KeyRound,
  Trash2,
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
    companyId: "comp-sri-traders",
    title: "",
    category: "Bedsheet",
    subCategory: "Double Bedsheet",
    price: "",
    originalPrice: "",
    stock: "25",
    fabric: "100% Combed Cotton (220 TC)",
    loomType: "Handloom / Mill Weave",
    craftTimeDays: "3",
    artisanName: "Sri Traders Unit",
    dimensions: "90 x 100 inches",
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

  // Check session storage on mount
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
        fetch("/api/companies"),
        fetch("/api/products"),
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

  // Upload Product Handler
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

  // Upload Company Handler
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
        setStatusMsg({ type: "success", text: `Company "${companyForm.name}" created with direct UPI routing!` });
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

  // Update Order Status Handler
  const handleUpdateOrderStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    try {
      const payload: any = {
        status: newOrderStatus,
        timelineEvent: {
          title: checkpointTitle || `Status updated to ${newOrderStatus.replace(/_/g, " ")}`,
          description: checkpointDesc || `Consignment checkpoint recorded by Sri Traders Admin.`,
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
        setStatusMsg({ type: "success", text: `Order #${selectedOrder.id} tracking updated!` });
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

  // Change Password Handler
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
        setStatusMsg({ type: "success", text: "Admin password successfully updated!" });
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

  // --- RENDER LOGIN SCREEN IF NOT AUTHENTICATED ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#faf6f0]">
        <div className="w-full max-w-md bg-white rounded-2xl p-8 border border-handloom-200 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-handloom-900 text-goldenZari-400 rounded-xl flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-handloom-950">Sri Traders Admin</h1>
            <p className="text-xs text-gray-500">
              Enter the master password to access product & company management
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">Admin Password</label>
              <input
                type="password"
                required
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500 focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3 bg-handloom-900 hover:bg-black text-white rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-md flex items-center justify-center gap-2"
            >
              {isVerifying ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <Unlock className="w-4 h-4 text-goldenZari-400" />
                  <span>Unlock Admin Portal</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Credential Hint for convenience */}
          <div className="bg-[#faf6f0] p-3 rounded-xl border border-handloom-200 text-center">
            <span className="text-[11px] text-gray-500 block">Default Security Password:</span>
            <code className="text-xs font-mono font-bold text-handloom-900 bg-white px-2 py-0.5 rounded border border-handloom-300 mt-1 inline-block select-all">
              admin@sritraders
            </code>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDER AUTHENTICATED DASHBOARD ---
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Admin Top Header */}
      <div className="bg-white p-6 rounded-2xl border border-handloom-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold text-handloom-950">Sri Traders</span>
            <span className="text-xs uppercase tracking-wider font-semibold bg-handloom-100 text-handloom-800 px-2 py-0.5 rounded border border-handloom-200">
              Admin Portal
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Manage Products, Partner Companies (AKM Textiles, ABC Textiles, Sri Traders, Pranav Impex), and Live Orders.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="px-3.5 py-2 text-xs font-semibold text-handloom-800 bg-handloom-50 border border-handloom-200 rounded-lg hover:bg-handloom-100 transition-colors flex items-center gap-1.5"
          >
            <span>Live Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Global Status Notification */}
      {statusMsg && (
        <div
          className={`p-3.5 rounded-xl text-xs font-medium flex items-center gap-2 shadow-sm ${
            statusMsg.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {statusMsg.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex border-b border-handloom-200 gap-2 sm:gap-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab("products")}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "products"
              ? "border-handloom-900 text-handloom-950"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Upload & Manage Products ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("companies")}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "companies"
              ? "border-handloom-900 text-handloom-950"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Companies & Direct UPI ({companies.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "orders"
              ? "border-handloom-900 text-handloom-950"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Orders & Live Tracking ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("password")}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === "password"
              ? "border-handloom-900 text-handloom-950"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <KeyRound className="w-4 h-4" />
          <span>Admin Password</span>
        </button>
      </div>

      {/* TAB 1: UPLOAD & MANAGE PRODUCTS */}
      {activeTab === "products" && (
        <div className="space-y-8">
          {/* Upload Product Form */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-6">
            <div className="border-b border-handloom-100 pb-3">
              <h2 className="font-serif text-lg font-bold text-handloom-950 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-handloom-700" />
                <span>Upload New Product</span>
              </h2>
              <p className="text-xs text-gray-500">
                Add Bedsheets, Towels, or Floor mats and assign to AKM Textiles, ABC Textiles, Sri Traders, or Pranav Impex.
              </p>
            </div>

            <form onSubmit={handleUploadProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Assign to Company *</label>
                  <select
                    value={productForm.companyId}
                    onChange={(e) => setProductForm({ ...productForm, companyId: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-medium"
                  >
                    {companies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.bankDetails.upiId})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-medium"
                  >
                    <option value="Bedsheet">Bedsheet</option>
                    <option value="Towels">Towels</option>
                    <option value="Floor mat">Floor mat</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Sub-Category</label>
                  <input
                    type="text"
                    placeholder="e.g. King Size Double / 600 GSM Terry"
                    value={productForm.subCategory}
                    onChange={(e) => setProductForm({ ...productForm, subCategory: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-3">
                  <label className="text-xs font-semibold text-gray-700">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sri Traders 100% Pure Cotton King Size Bedsheet with 2 Pillow Covers"
                    value={productForm.title}
                    onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Selling Price (₹) *</label>
                  <input
                    type="number"
                    required
                    placeholder="1299"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Original MRP (₹)</label>
                  <input
                    type="number"
                    placeholder="1899"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Stock Units *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Dimensions / Size</label>
                  <input
                    type="text"
                    placeholder="e.g. 108 x 108 inches"
                    value={productForm.dimensions}
                    onChange={(e) => setProductForm({ ...productForm, dimensions: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Fabric / Material</label>
                  <input
                    type="text"
                    placeholder="e.g. 100% Combed Cotton / 600 GSM"
                    value={productForm.fabric}
                    onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Loom / Weave Technique</label>
                  <input
                    type="text"
                    placeholder="e.g. Handloom Weave / Jacquard"
                    value={productForm.loomType}
                    onChange={(e) => setProductForm({ ...productForm, loomType: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-3">
                  <label className="text-xs font-semibold text-gray-700">Image URL (Direct Unsplash / Web URL)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={productForm.imageUrl}
                    onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-3">
                  <label className="text-xs font-semibold text-gray-700">Product Description</label>
                  <textarea
                    rows={2}
                    placeholder="Textile specifications, weave details, feel..."
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-handloom-900 hover:bg-black text-white rounded-xl text-xs font-semibold shadow flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-goldenZari-400" />
                  <span>Upload & Publish Product</span>
                </button>
              </div>
            </form>
          </div>

          {/* Existing Products Catalog Table */}
          <div className="bg-white rounded-2xl border border-handloom-200 overflow-hidden shadow-sm">
            <div className="p-5 bg-[#faf6f0] border-b border-handloom-200">
              <h3 className="font-serif text-sm font-bold text-handloom-950">
                Active Catalog Items ({products.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Company</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3">Direct UPI ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50/50">
                      <td className="p-3 font-semibold text-gray-900 max-w-xs truncate">
                        {p.title}
                      </td>
                      <td className="p-3 text-handloom-800 font-medium">{p.companyName}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-handloom-100 text-handloom-800 font-semibold">
                          {p.category}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-gray-900">₹{p.price.toLocaleString("en-IN")}</td>
                      <td className="p-3 text-gray-600">{p.stock} units</td>
                      <td className="p-3 font-mono text-gray-700 text-[11px]">{p.companyUpiId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPANIES & DIRECT UPI MANAGEMENT */}
      {activeTab === "companies" && (
        <div className="space-y-8">
          {/* Add New Company Form */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-6">
            <div className="border-b border-handloom-100 pb-3">
              <h2 className="font-serif text-lg font-bold text-handloom-950 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-handloom-700" />
                <span>Add / Onboard Textile Company</span>
              </h2>
              <p className="text-xs text-gray-500">
                Setup company profile and official bank account for direct UPI routing.
              </p>
            </div>

            <form onSubmit={handleUploadCompany} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Company Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AKM textiles, ABC textiles..."
                    value={companyForm.name}
                    onChange={(e) => setCompanyForm({ ...companyForm, name: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Tagline / Specialization</label>
                  <input
                    type="text"
                    placeholder="e.g. Master Jacquard Weaves"
                    value={companyForm.tagline}
                    onChange={(e) => setCompanyForm({ ...companyForm, tagline: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">City / State</label>
                  <input
                    type="text"
                    placeholder="e.g. Salem, Tamil Nadu"
                    value={companyForm.city}
                    onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Direct Bank & UPI Fields */}
                <div className="space-y-1.5 sm:col-span-3 pt-2 border-t border-gray-100">
                  <span className="text-xs font-bold text-handloom-900 uppercase tracking-wider block">
                    Direct Bank & UPI Payment Routing Details
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Company UPI ID (VPA) *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. companyname@upi / @sbi"
                    value={companyForm.upiId}
                    onChange={(e) => setCompanyForm({ ...companyForm, upiId: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-mono font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Bank Name & Branch *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. HDFC Bank, Salem"
                    value={companyForm.bankName}
                    onChange={(e) => setCompanyForm({ ...companyForm, bankName: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Account Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 50200084120934"
                    value={companyForm.accountNumber}
                    onChange={(e) => setCompanyForm({ ...companyForm, accountNumber: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">IFSC Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="HDFC0000412"
                    value={companyForm.ifsc}
                    onChange={(e) => setCompanyForm({ ...companyForm, ifsc: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-mono uppercase"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Account Holder Name</label>
                  <input
                    type="text"
                    placeholder="e.g. AKM Textiles Partnership"
                    value={companyForm.accountHolderName}
                    onChange={(e) => setCompanyForm({ ...companyForm, accountHolderName: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700">Contact Phone</label>
                  <input
                    type="text"
                    value={companyForm.contactPhone}
                    onChange={(e) => setCompanyForm({ ...companyForm, contactPhone: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-handloom-900 hover:bg-black text-white rounded-xl text-xs font-semibold shadow flex items-center gap-2"
                >
                  <Save className="w-4 h-4 text-goldenZari-400" />
                  <span>Save & Onboard Company</span>
                </button>
              </div>
            </form>
          </div>

          {/* Current Companies Table */}
          <div className="bg-white rounded-2xl border border-handloom-200 overflow-hidden shadow-sm">
            <div className="p-5 bg-[#faf6f0] border-b border-handloom-200">
              <h3 className="font-serif text-sm font-bold text-handloom-950">
                Registered Companies & Direct UPI Accounts ({companies.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                  <tr>
                    <th className="p-3">Company</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Direct UPI ID</th>
                    <th className="p-3">Bank</th>
                    <th className="p-3">Account No</th>
                    <th className="p-3">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {companies.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50/50">
                      <td className="p-3 font-bold text-gray-900 flex items-center gap-2">
                        <span>{c.name}</span>
                        {c.name.toLowerCase().includes("sri traders") && (
                          <span className="text-[10px] bg-goldenZari-500/20 text-goldenZari-600 border border-goldenZari-500/30 px-1.5 py-0.5 rounded font-bold">
                            Primary Hub
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-gray-600">{c.tagline}</td>
                      <td className="p-3 font-mono font-bold text-handloom-900 bg-handloom-50/50 px-2 py-1 rounded">
                        {c.bankDetails.upiId}
                      </td>
                      <td className="p-3 text-gray-700">{c.bankDetails.bankName}</td>
                      <td className="p-3 font-mono text-gray-600">{c.bankDetails.accountNumber}</td>
                      <td className="p-3 text-gray-500">{c.city}, {c.state}</td>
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
          <div className="bg-white rounded-2xl border border-handloom-200 overflow-hidden shadow-sm">
            <div className="p-5 bg-[#faf6f0] border-b border-handloom-200 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-sm font-bold text-handloom-950">
                  All Customer Orders & Consignments ({orders.length})
                </h3>
                <p className="text-xs text-gray-500">
                  Select an order to update tracking stages and post live checkpoints for customer tracking.
                </p>
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {orders.map((ord) => (
                <div key={ord.id} className="p-6 space-y-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sm text-handloom-950">
                        {ord.id}
                      </span>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        UPI: {ord.payment.status}
                      </span>
                      <span className="text-xs text-gray-500 font-mono">
                        Ref: {ord.payment.transactionRef || "Verified"}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-handloom-950 px-3 py-1 bg-handloom-100 rounded-full">
                        {ord.status.replace(/_/g, " ")}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedOrder(ord);
                          setNewOrderStatus(ord.status);
                          setCarrierName(ord.shipping.carrier);
                          setTrackingNumber(ord.shipping.trackingNumber);
                        }}
                        className="px-3 py-1 bg-handloom-800 hover:bg-handloom-900 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm"
                      >
                        <Truck className="w-3.5 h-3.5 text-goldenZari-400" />
                        <span>Update Tracking</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Beneficiary Company</span>
                      <p className="font-bold text-gray-900">{ord.companyName}</p>
                      <p className="font-mono text-gray-600">UPI: {ord.payment.upiId}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Customer & Address</span>
                      <p className="font-bold text-gray-900">{ord.customer.name} ({ord.customer.phone})</p>
                      <p className="text-gray-600 truncate">{ord.customer.city}, {ord.customer.state}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 block uppercase text-[10px]">Courier Consignment</span>
                      <p className="font-medium text-gray-900">{ord.shipping.carrier}</p>
                      <p className="font-mono text-gray-600">AWB: {ord.shipping.trackingNumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal to update tracking */}
          {selectedOrder && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
              <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 border border-handloom-200 shadow-2xl">
                <div className="flex items-center justify-between border-b border-handloom-100 pb-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-handloom-950">
                      Update Order #{selectedOrder.id}
                    </h3>
                    <p className="text-xs text-gray-500">Live checkpoints show up on customer tracking page</p>
                  </div>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-gray-400 hover:text-gray-600 text-sm font-bold"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleUpdateOrderStatus} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Fulfillment Stage:</label>
                    <select
                      value={newOrderStatus}
                      onChange={(e) => setNewOrderStatus(e.target.value as OrderStatus)}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-semibold"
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
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">Courier Carrier:</label>
                      <input
                        type="text"
                        value={carrierName}
                        onChange={(e) => setCarrierName(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-700 block">Consignment / AWB No:</label>
                      <input
                        type="text"
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Checkpoint Title:</label>
                    <input
                      type="text"
                      placeholder="e.g. Dispatched from Karur Hub"
                      value={checkpointTitle}
                      onChange={(e) => setCheckpointTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 block">Checkpoint Description:</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Consignment handed to India Post speed post."
                      value={checkpointDesc}
                      onChange={(e) => setCheckpointDesc(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(null)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-handloom-900 hover:bg-black text-white rounded-lg text-xs font-semibold shadow"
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
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-6 max-w-md">
          <div className="border-b border-handloom-100 pb-3">
            <h2 className="font-serif text-lg font-bold text-handloom-950 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-handloom-700" />
              <span>Change Admin Portal Password</span>
            </h2>
            <p className="text-xs text-gray-500">
              Update the password required to access this admin panel.
            </p>
          </div>

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">Current Password *</label>
              <input
                type="password"
                required
                value={oldPass}
                onChange={(e) => setOldPass(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">New Password *</label>
              <input
                type="password"
                required
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-gray-300 rounded-xl"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-handloom-900 hover:bg-black text-white rounded-xl text-xs font-semibold shadow"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
