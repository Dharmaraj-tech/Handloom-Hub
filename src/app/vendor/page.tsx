"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Company, Product, Order, OrderStatus } from "@/types";
import {
  Building2,
  Package,
  PlusCircle,
  Truck,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Save,
  AlertCircle,
  Sparkles,
} from "lucide-react";

export default function VendorDashboardPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "add-product" | "bank-settings">("orders");
  const [loading, setLoading] = useState(true);

  // Status update modal / form
  const [selectedOrderToUpdate, setSelectedOrderToUpdate] = useState<Order | null>(null);
  const [updateStatus, setUpdateStatus] = useState<OrderStatus>("PREPARING");
  const [carrierName, setCarrierName] = useState("India Post Speed Post");
  const [trackingAwb, setTrackingAwb] = useState("");
  const [timelineTitle, setTimelineTitle] = useState("");
  const [timelineDesc, setTimelineDesc] = useState("");
  const [timelineLocation, setTimelineLocation] = useState("");
  const [isUpdatingOrder, setIsUpdatingOrder] = useState(false);

  // New Product Form State
  const [newProduct, setNewProduct] = useState({
    title: "",
    category: "saree",
    subCategory: "",
    price: "",
    originalPrice: "",
    stock: "5",
    fabric: "100% Pure Mulberry Silk",
    loomType: "Traditional Pit Loom",
    craftTimeDays: "15",
    artisanName: "",
    zariType: "Pure Silver Gold Zari",
    giCertified: true,
    dimensions: "6.2 meters with blouse",
    washCare: "Dry Clean Only",
    imageUrl: "",
    description: "",
  });
  const [productSuccess, setProductSuccess] = useState("");

  // Bank & UPI edit state
  const [bankForm, setBankForm] = useState({
    upiId: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    accountHolderName: "",
  });
  const [bankSuccess, setBankSuccess] = useState("");

  const currentCompany = companies.find((c) => c.id === selectedCompanyId);

  const fetchDashboardData = async () => {
    try {
      const [compRes, prodRes, ordRes] = await Promise.all([
        fetch("/api/companies"),
        fetch("/api/products"),
        fetch("/api/orders"),
      ]);

      const compData = await compRes.json();
      const prodData = await prodRes.json();
      const ordData = await ordRes.json();

      if (compData.success && compData.companies) {
        setCompanies(compData.companies);
        if (!selectedCompanyId && compData.companies.length > 0) {
          setSelectedCompanyId(compData.companies[0].id);
        }
      }
      if (prodData.success) setProducts(prodData.products);
      if (ordData.success) setOrders(ordData.orders);
    } catch (e) {
      console.error("Dashboard fetch error", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Update bankForm when currentCompany changes
  useEffect(() => {
    if (currentCompany) {
      setBankForm({
        upiId: currentCompany.bankDetails.upiId,
        bankName: currentCompany.bankDetails.bankName,
        accountNumber: currentCompany.bankDetails.accountNumber,
        ifsc: currentCompany.bankDetails.ifsc,
        accountHolderName: currentCompany.bankDetails.accountHolderName,
      });
    }
  }, [currentCompany]);

  // Filter orders and products for current selected company
  const companyOrders = orders.filter((o) => o.companyId === selectedCompanyId);
  const companyProducts = products.filter((p) => p.companyId === selectedCompanyId);

  const totalRevenue = companyOrders
    .filter((o) => o.payment.status === "VERIFIED" || o.status !== "PAYMENT_PENDING")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const handleUpdateOrderStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderToUpdate) return;
    setIsUpdatingOrder(true);

    try {
      const payload: any = {
        status: updateStatus,
        timelineEvent: {
          title: timelineTitle || `Status updated to ${updateStatus.replace(/_/g, " ")}`,
          description: timelineDesc || `Order fulfillment status updated by ${currentCompany?.name}.`,
          location: timelineLocation || currentCompany?.city || "Weaving Center",
        },
      };

      if (trackingAwb.trim()) {
        payload.shippingUpdates = {
          carrier: carrierName,
          trackingNumber: trackingAwb.trim(),
          trackingUrl: carrierName.toLowerCase().includes("india post")
            ? "https://www.indiapost.gov.in/"
            : "https://www.bluedart.com/",
        };
      }

      const res = await fetch(`/api/orders/${selectedOrderToUpdate.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setSelectedOrderToUpdate(null);
        setTimelineTitle("");
        setTimelineDesc("");
        setTrackingAwb("");
        fetchDashboardData();
      }
    } catch (err) {
      console.error("Order status update failed", err);
    } finally {
      setIsUpdatingOrder(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCompany) return;

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyId: currentCompany.id,
          companyName: currentCompany.name,
          companyUpiId: currentCompany.bankDetails.upiId,
          companyBankName: currentCompany.bankDetails.bankName,
          title: newProduct.title,
          category: newProduct.category,
          subCategory: newProduct.subCategory || "Heritage Handloom",
          price: Number(newProduct.price),
          originalPrice: Number(newProduct.originalPrice || newProduct.price),
          stock: Number(newProduct.stock),
          images: [
            newProduct.imageUrl ||
              "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
          ],
          description: newProduct.description,
          weaveDetails: {
            fabric: newProduct.fabric,
            loomType: newProduct.loomType,
            craftTimeDays: Number(newProduct.craftTimeDays),
            originState: currentCompany.state,
            giCertified: newProduct.giCertified,
            artisanName: newProduct.artisanName || `${currentCompany.name} Master Artisan`,
            zariType: newProduct.zariType,
          },
          dimensions: newProduct.dimensions,
          washCare: newProduct.washCare,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setProductSuccess("Product added successfully! It is now live in the handloom catalog.");
        setNewProduct({
          title: "",
          category: "saree",
          subCategory: "",
          price: "",
          originalPrice: "",
          stock: "5",
          fabric: "100% Pure Mulberry Silk",
          loomType: "Traditional Pit Loom",
          craftTimeDays: "15",
          artisanName: "",
          zariType: "Pure Silver Gold Zari",
          giCertified: true,
          dimensions: "6.2 meters with blouse",
          washCare: "Dry Clean Only",
          imageUrl: "",
          description: "",
        });
        fetchDashboardData();
        setTimeout(() => setProductSuccess(""), 4000);
      }
    } catch (err) {
      console.error("Product creation failed", err);
    }
  };

  const handleSaveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCompany) return;

    try {
      const res = await fetch(`/api/companies/${currentCompany.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bankDetails: bankForm,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setBankSuccess("Bank and UPI settlement details updated! Customer payments will now route to this UPI ID.");
        fetchDashboardData();
        setTimeout(() => setBankSuccess(""), 4000);
      }
    } catch (err) {
      console.error("Failed to update bank details", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-handloom-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* Top Banner: Guild / Company Switcher */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-handloom-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-handloom-700 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-handloom-600" /> Artisan Cooperative & Guild Dashboard
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-handloom-950 mt-1">
            {currentCompany?.name}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {currentCompany?.city}, {currentCompany?.state} • Direct UPI Account:{" "}
            <strong className="font-mono text-handloom-900">{currentCompany?.bankDetails.upiId}</strong>
          </p>
        </div>

        {/* Switch Society Dropdown */}
        <div className="space-y-1.5 bg-[#faf6f0] p-3 rounded-2xl border border-handloom-200">
          <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
            Switch Managing Society:
          </label>
          <select
            value={selectedCompanyId}
            onChange={(e) => setSelectedCompanyId(e.target.value)}
            className="w-full sm:w-72 px-3 py-2 text-xs bg-white border border-handloom-300 rounded-xl font-medium focus:ring-2 focus:ring-handloom-500 focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-handloom-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase">Direct UPI Revenue</span>
            <div className="p-2 bg-green-50 text-green-700 rounded-lg">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-3xl font-bold text-handloom-950">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </div>
          <span className="text-[11px] text-green-700 font-medium block mt-1">
            Deposited directly into society bank account
          </span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-handloom-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase">Total Orders</span>
            <div className="p-2 bg-handloom-50 text-handloom-700 rounded-lg">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-3xl font-bold text-handloom-950">
            {companyOrders.length}
          </div>
          <span className="text-[11px] text-gray-500 block mt-1">
            Managed & fulfilled by this society
          </span>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-handloom-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-500 uppercase">Active Products</span>
            <div className="p-2 bg-goldenZari-50 text-goldenZari-600 rounded-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-3xl font-bold text-handloom-950">
            {companyProducts.length}
          </div>
          <span className="text-[11px] text-gray-500 block mt-1">
            Live in the intermediate catalog
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-handloom-200 gap-4">
        <button
          onClick={() => setActiveTab("orders")}
          className={`pb-3 text-sm font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "orders"
              ? "border-handloom-800 text-handloom-900"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Customer Orders & Tracking ({companyOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("add-product")}
          className={`pb-3 text-sm font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "add-product"
              ? "border-handloom-800 text-handloom-900"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Handloom Product</span>
        </button>

        <button
          onClick={() => setActiveTab("bank-settings")}
          className={`pb-3 text-sm font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "bank-settings"
              ? "border-handloom-800 text-handloom-900"
              : "border-transparent text-gray-500 hover:text-gray-900"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Bank & UPI Routing Settings</span>
        </button>
      </div>

      {/* TAB 1: Orders & Fulfillment Tracker */}
      {activeTab === "orders" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-handloom-200 overflow-hidden shadow-sm">
            <div className="p-5 bg-[#faf6f0] border-b border-handloom-200 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-base font-bold text-handloom-950">
                  Incoming Orders for {currentCompany?.name}
                </h3>
                <p className="text-xs text-gray-500">
                  Update fulfillment checkpoints and tracking numbers. Changes immediately reflect on the customer’s live tracking page.
                </p>
              </div>
            </div>

            {companyOrders.length === 0 ? (
              <div className="p-12 text-center text-gray-500 text-xs">
                No orders received yet for this society. Place an order on the storefront to test live tracking!
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {companyOrders.map((ord) => (
                  <div key={ord.id} className="p-6 space-y-4 hover:bg-gray-50/50 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-sm text-handloom-950">
                          {ord.id}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {ord.payment.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-handloom-950 px-3 py-1 bg-handloom-100 rounded-full">
                          Status: {ord.status.replace(/_/g, " ")}
                        </span>
                        <Link
                          href={`/orders/${ord.id}`}
                          target="_blank"
                          className="text-xs text-handloom-700 hover:text-handloom-950 flex items-center gap-1 font-semibold"
                        >
                          Customer View <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Customer & Item info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-gray-500 block uppercase text-[10px]">Customer Details</span>
                        <p className="font-bold text-gray-900">{ord.customer.name}</p>
                        <p className="text-gray-600">{ord.customer.phone}</p>
                        <p className="text-gray-600 truncate">{ord.customer.city}, {ord.customer.state}</p>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-gray-500 block uppercase text-[10px]">UPI Bank Payment</span>
                        <p className="font-bold text-emerald-800">₹{ord.totalAmount.toLocaleString("en-IN")}</p>
                        <p className="text-gray-600 font-mono">UTR: {ord.payment.transactionRef || "Verified"}</p>
                        <p className="text-gray-600">UPI: {ord.payment.upiId}</p>
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-gray-500 block uppercase text-[10px]">Shipping Details</span>
                        <p className="font-medium text-gray-900">{ord.shipping.carrier}</p>
                        <p className="font-mono text-gray-600">AWB: {ord.shipping.trackingNumber}</p>
                        <p className="text-gray-600">Est. Delivery: {ord.shipping.estimatedDeliveryDate}</p>
                      </div>
                    </div>

                    {/* Update Action Button */}
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => {
                          setSelectedOrderToUpdate(ord);
                          setUpdateStatus(ord.status);
                          setCarrierName(ord.shipping.carrier);
                          setTrackingAwb(ord.shipping.trackingNumber);
                        }}
                        className="px-4 py-2 bg-handloom-800 hover:bg-handloom-900 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5 text-goldenZari-400" />
                        <span>Update Tracking & Checkpoints</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: Update Order Fulfillment Checkpoint */}
      {selectedOrderToUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 border border-handloom-200 shadow-2xl">
            <div className="flex items-center justify-between border-b border-handloom-100 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-handloom-950">
                  Update Order #{selectedOrderToUpdate.id}
                </h3>
                <p className="text-xs text-gray-500">Live tracking updates for the customer</p>
              </div>
              <button
                onClick={() => setSelectedOrderToUpdate(null)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateOrderStatus} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Fulfillment Stage:</label>
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value as OrderStatus)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-handloom-500 font-semibold"
                >
                  <option value="PAYMENT_CONFIRMED">Payment Confirmed</option>
                  <option value="PREPARING">Preparing & Quality Inspection (Silk Mark QC)</option>
                  <option value="DISPATCHED">Dispatched with Courier Carrier</option>
                  <option value="IN_TRANSIT">In Transit (Hub Checkpoint)</option>
                  <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                  <option value="DELIVERED">Delivered</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 block">Carrier Service:</label>
                  <input
                    type="text"
                    value={carrierName}
                    onChange={(e) => setCarrierName(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                    placeholder="e.g. India Post Speed Post"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 block">Consignment / AWB No:</label>
                  <input
                    type="text"
                    value={trackingAwb}
                    onChange={(e) => setTrackingAwb(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg font-mono"
                    placeholder="e.g. EM920491820IN"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Checkpoint Title:</label>
                <input
                  type="text"
                  value={timelineTitle}
                  onChange={(e) => setTimelineTitle(e.target.value)}
                  placeholder="e.g. Passed Silk Mark quality check and packed"
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Checkpoint Location:</label>
                <input
                  type="text"
                  value={timelineLocation}
                  onChange={(e) => setTimelineLocation(e.target.value)}
                  placeholder="e.g. Kanchipuram Weaving Facility, Tamil Nadu"
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">Checkpoint Description:</label>
                <textarea
                  rows={2}
                  value={timelineDesc}
                  onChange={(e) => setTimelineDesc(e.target.value)}
                  placeholder="e.g. Traditional packaging completed. Handed to postal pickup executive."
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrderToUpdate(null)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingOrder}
                  className="px-5 py-2 bg-handloom-800 hover:bg-handloom-900 text-white rounded-lg text-xs font-semibold shadow flex items-center gap-1.5"
                >
                  {isUpdatingOrder ? "Saving Checkpoint..." : "Save & Update Live Tracking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: Add Handloom Product Form */}
      {activeTab === "add-product" && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-serif text-lg font-bold text-handloom-950">
              List a New Handloom Masterpiece
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Product will be listed under <strong>{currentCompany?.name}</strong> with direct UPI payments directed to <strong>{currentCompany?.bankDetails.upiId}</strong>.
            </p>
          </div>

          {productSuccess && (
            <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
              <span>{productSuccess}</span>
            </div>
          )}

          <form onSubmit={handleAddProduct} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Handwoven Pure Mulberry Silk Saree with Temple Korvai Zari"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-handloom-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Category *</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                >
                  <option value="saree">Saree</option>
                  <option value="dupatta">Dupatta</option>
                  <option value="shawl">Shawl / Stole</option>
                  <option value="kurta">Kurta / Fabric</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Sub-Category / Craft Style</label>
                <input
                  type="text"
                  placeholder="e.g. Kanchipuram Korvai / Double Ikat"
                  value={newProduct.subCategory}
                  onChange={(e) => setNewProduct({ ...newProduct, subCategory: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Selling Price (₹) *</label>
                <input
                  type="number"
                  required
                  placeholder="14500"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Original MRP (₹)</label>
                <input
                  type="number"
                  placeholder="18000"
                  value={newProduct.originalPrice}
                  onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Fabric Composition *</label>
                <input
                  type="text"
                  required
                  placeholder="100% Pure Mulberry Silk with Silk Mark"
                  value={newProduct.fabric}
                  onChange={(e) => setNewProduct({ ...newProduct, fabric: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Loom Type *</label>
                <input
                  type="text"
                  required
                  placeholder="Traditional Pit Loom"
                  value={newProduct.loomType}
                  onChange={(e) => setNewProduct({ ...newProduct, loomType: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Crafting Time (Days) *</label>
                <input
                  type="number"
                  required
                  placeholder="18"
                  value={newProduct.craftTimeDays}
                  onChange={(e) => setNewProduct({ ...newProduct, craftTimeDays: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700">Master Weaver / Artisan Name</label>
                <input
                  type="text"
                  placeholder="e.g. Master Weaver S. Arumugam"
                  value={newProduct.artisanName}
                  onChange={(e) => setNewProduct({ ...newProduct, artisanName: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700">High Resolution Image URL *</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-gray-700">Craft Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the weaving technique, motif symbolism, dye heritage..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
                />
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="px-6 py-3 bg-handloom-800 hover:bg-handloom-900 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Publish Handloom Product</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: Bank & UPI Routing Settings */}
      {activeTab === "bank-settings" && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-handloom-200 shadow-sm space-y-6 max-w-2xl">
          <div>
            <h3 className="font-serif text-lg font-bold text-handloom-950">
              Direct UPI Bank Settlement Configuration
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Whenever a customer purchases products crafted by <strong>{currentCompany?.name}</strong>, customer UPI app payments are dispatched straight to this account.
            </p>
          </div>

          {bankSuccess && (
            <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
              <span>{bankSuccess}</span>
            </div>
          )}

          <form onSubmit={handleSaveBank} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">
                Primary UPI ID (VPA) *
              </label>
              <input
                type="text"
                required
                value={bankForm.upiId}
                onChange={(e) => setBankForm({ ...bankForm, upiId: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-xl font-mono focus:ring-2 focus:ring-handloom-500 font-bold"
              />
              <span className="text-[11px] text-gray-500 block">
                e.g. societyname@sbi, weaversguild@upi, 9840123456@pnb
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">
                Bank Name & Branch *
              </label>
              <input
                type="text"
                required
                value={bankForm.bankName}
                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">
                  Account Number *
                </label>
                <input
                  type="text"
                  required
                  value={bankForm.accountNumber}
                  onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 block">
                  IFSC Code *
                </label>
                <input
                  type="text"
                  required
                  value={bankForm.ifsc}
                  onChange={(e) => setBankForm({ ...bankForm, ifsc: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl font-mono uppercase"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 block">
                Account Holder / Society Legal Entity Name *
              </label>
              <input
                type="text"
                required
                value={bankForm.accountHolderName}
                onChange={(e) => setBankForm({ ...bankForm, accountHolderName: e.target.value })}
                className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-handloom-800 hover:bg-handloom-900 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Bank & UPI Settings</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
