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
  ExternalLink,
  Save,
  Sparkles,
} from "lucide-react";

export default function VendorDashboardPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "add-product" | "bank-settings">("orders");
  const [loading, setLoading] = useState(true);

  // Status update modal
  const [selectedOrderToUpdate, setSelectedOrderToUpdate] = useState<Order | null>(null);
  const [updateStatus, setUpdateStatus] = useState<OrderStatus>("PREPARING");
  const [carrierName, setCarrierName] = useState("India Post Speed Post");
  const [trackingAwb, setTrackingAwb] = useState("");
  const [timelineTitle, setTimelineTitle] = useState("");
  const [timelineDesc, setTimelineDesc] = useState("");
  const [timelineLocation, setTimelineLocation] = useState("");
  const [isUpdatingOrder, setIsUpdatingOrder] = useState(false);

  // Product Form
  const [newProduct, setNewProduct] = useState({
    title: "",
    category: "Bedsheet",
    subCategory: "Double Bedsheet",
    price: "",
    originalPrice: "",
    stock: "20",
    fabric: "100% Pure Combed Cotton",
    loomType: "Handloom / Auto Weave",
    craftTimeDays: "3",
    artisanName: "",
    zariType: "",
    giCertified: true,
    dimensions: "90 x 100 inches",
    washCare: "Machine Wash Cold",
    imageUrl: "",
    description: "",
  });
  const [productSuccess, setProductSuccess] = useState("");

  // Bank Form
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
        fetch("/api/companies?scope=vendor"),
        fetch("/api/products?scope=vendor"),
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
              (newProduct.category === "Bedsheet"
                ? "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
                : newProduct.category === "Towels"
                ? "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                : "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"),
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
        setProductSuccess("Product added successfully! It is now live in the catalog.");
        setNewProduct({
          title: "",
          category: "Bedsheet",
          subCategory: "Double Bedsheet",
          price: "",
          originalPrice: "",
          stock: "20",
          fabric: "100% Pure Combed Cotton",
          loomType: "Handloom / Auto Weave",
          craftTimeDays: "3",
          artisanName: "",
          zariType: "",
          giCertified: true,
          dimensions: "90 x 100 inches",
          washCare: "Machine Wash Cold",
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
        setBankSuccess("Bank and direct UPI settlement details updated.");
        fetchDashboardData();
        setTimeout(() => setBankSuccess(""), 4000);
      }
    } catch (err) {
      console.error("Failed to update bank details", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#F7F2E8]">
        <div className="w-8 h-8 border-2 border-[#722F37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 bg-[#F7F2E8]">
      {/* Top Banner: Company Switcher */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#722F37] flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" /> Weaving House Workspace
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#332B27] mt-1">
            {currentCompany?.name}
          </h1>
          <p className="text-xs text-[#665A50] font-light mt-1 break-words">
            Direct UPI Routing VPA: <strong className="font-mono text-[#722F37] break-all">{currentCompany?.bankDetails.upiId}</strong> ({currentCompany?.bankDetails.bankName})
          </p>
        </div>

        {/* Switch Society Dropdown */}
        <div className="space-y-1.5 bg-[#F7F2E8] p-3 rounded-[6px] border border-[#E5D9C9]">
          <label className="text-[10px] font-bold text-[#332B27] block uppercase tracking-wider">
            Switch Partner House:
          </label>
          <select
            value={selectedCompanyId}
            onChange={(e) => setSelectedCompanyId(e.target.value)}
            className="w-full sm:w-64 px-3 py-1.5 text-base sm:text-xs bg-white border border-[#E5D9C9] rounded-[4px] font-medium focus:outline-none"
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
        <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] shadow-sm">
          <span className="text-[10px] font-semibold text-[#665A50] uppercase tracking-wider block mb-1">Direct UPI Revenue</span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#722F37]">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </div>
          <span className="text-[11px] text-[#254C3A] font-medium block mt-1">
            Deposited directly into house bank account
          </span>
        </div>

        <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] shadow-sm">
          <span className="text-[10px] font-semibold text-[#665A50] uppercase tracking-wider block mb-1">Total Orders</span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#332B27]">
            {companyOrders.length}
          </div>
          <span className="text-[11px] text-[#665A50] font-light block mt-1">
            Fulfillments assigned to this house
          </span>
        </div>

        <div className="bg-[#FFFFFF] p-6 rounded-[8px] border border-[#E5D9C9] shadow-sm">
          <span className="text-[10px] font-semibold text-[#665A50] uppercase tracking-wider block mb-1">Active Products</span>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#332B27]">
            {companyProducts.length}
          </div>
          <span className="text-[11px] text-[#665A50] font-light block mt-1">
            Live in the intermediate catalog
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-[#E5D9C9] gap-4 sm:gap-6 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          onClick={() => setActiveTab("orders")}
          className={`shrink-0 whitespace-nowrap pb-3 text-xs uppercase tracking-wider font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "orders"
              ? "border-[#722F37] text-[#722F37]"
              : "border-transparent text-[#665A50] hover:text-[#332B27]"
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Fulfillments & Checkpoints ({companyOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("add-product")}
          className={`shrink-0 whitespace-nowrap pb-3 text-xs uppercase tracking-wider font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "add-product"
              ? "border-[#722F37] text-[#722F37]"
              : "border-transparent text-[#665A50] hover:text-[#332B27]"
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </button>

        <button
          onClick={() => setActiveTab("bank-settings")}
          className={`shrink-0 whitespace-nowrap pb-3 text-xs uppercase tracking-wider font-bold border-b-2 flex items-center gap-2 transition-colors ${
            activeTab === "bank-settings"
              ? "border-[#722F37] text-[#722F37]"
              : "border-transparent text-[#665A50] hover:text-[#332B27]"
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Direct UPI & Bank Settings</span>
        </button>
      </div>

      {/* TAB 1: Orders */}
      {activeTab === "orders" && (
        <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm">
          <div className="p-4 bg-[#FAF7F1] border-b border-[#E5D9C9]">
            <h3 className="font-serif text-sm font-bold text-[#332B27]">
              Incoming Orders for {currentCompany?.name}
            </h3>
          </div>

          {companyOrders.length === 0 ? (
            <div className="p-12 text-center text-[#665A50] text-xs font-light">
              No orders received yet for this house.
            </div>
          ) : (
            <div className="divide-y divide-[#E5D9C9]/50">
              {companyOrders.map((ord) => (
                <div key={ord.id} className="p-5 space-y-3 hover:bg-[#FAF7F1] transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="font-mono font-bold text-xs text-[#332B27] break-all">{ord.id}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-[4px] bg-[#254C3A]/10 text-[#254C3A]">
                        {ord.payment.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] border border-[#E5D9C9]">
                        {ord.status.replace(/_/g, " ")}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedOrderToUpdate(ord);
                          setUpdateStatus(ord.status);
                          setCarrierName(ord.shipping.carrier);
                          setTrackingAwb(ord.shipping.trackingNumber);
                        }}
                        className="px-3 py-1 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold flex items-center gap-1 shadow-sm"
                      >
                        <Truck className="w-3.5 h-3.5 text-[#C5A46D]" />
                        <span>Update Tracking</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Customer</span>
                      <p className="font-bold text-[#332B27]">{ord.customer.name}</p>
                      <p className="text-[#665A50]">{ord.customer.phone}</p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Amount Credited</span>
                      <p className="font-serif font-bold text-[#722F37] text-sm">₹{ord.totalAmount.toLocaleString("en-IN")}</p>
                      <p className="text-[#665A50] font-mono text-[11px]">{ord.payment.upiId}</p>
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
          )}
        </div>
      )}

      {/* Update Checkpoint Modal */}
      {selectedOrderToUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332B27]/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FFFFFF] rounded-[8px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 border border-[#E5D9C9] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#E5D9C9] pb-3">
              <h3 className="font-serif text-base font-bold text-[#332B27] break-all">
                Update Order #{selectedOrderToUpdate.id}
              </h3>
              <button
                onClick={() => setSelectedOrderToUpdate(null)}
                className="text-[#665A50] hover:text-[#332B27] text-sm font-bold shrink-0"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateOrderStatus} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#332B27] block">Fulfillment Stage:</label>
                <select
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value as OrderStatus)}
                  className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-semibold"
                >
                  <option value="PAYMENT_CONFIRMED">Payment Confirmed</option>
                  <option value="PREPARING">Preparing & Quality Check</option>
                  <option value="DISPATCHED">Dispatched with Courier</option>
                  <option value="IN_TRANSIT">In Transit (Hub Checkpoint)</option>
                  <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                  <option value="DELIVERED">Delivered</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#332B27] block">Carrier:</label>
                  <input
                    type="text"
                    value={carrierName}
                    onChange={(e) => setCarrierName(e.target.value)}
                    className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#332B27] block">AWB No:</label>
                  <input
                    type="text"
                    value={trackingAwb}
                    onChange={(e) => setTrackingAwb(e.target.value)}
                    className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#332B27] block">Checkpoint Title:</label>
                <input
                  type="text"
                  placeholder="e.g. Package inspected & dispatched"
                  value={timelineTitle}
                  onChange={(e) => setTimelineTitle(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrderToUpdate(null)}
                  className="px-4 py-2 bg-[#F7F2E8] text-[#332B27] rounded-[6px] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdatingOrder}
                  className="px-5 py-2 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold shadow-sm"
                >
                  Save Checkpoint
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: Add Product */}
      {activeTab === "add-product" && (
        <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6">
          <div className="border-b border-[#E5D9C9] pb-3">
            <h3 className="font-serif text-base font-bold text-[#332B27]">
              List Product under {currentCompany?.name}
            </h3>
            <p className="text-xs text-[#665A50] font-light">
              Customer payments route directly to <strong>{currentCompany?.bankDetails.upiId}</strong>.
            </p>
          </div>

          {productSuccess && (
            <div className="p-3 bg-[#254C3A]/10 border border-[#254C3A]/30 text-[#254C3A] rounded-[6px] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{productSuccess}</span>
            </div>
          )}

          <form onSubmit={handleAddProduct} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100% Combed Cotton Jacquard Bedsheet"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Category *</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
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
                  value={newProduct.subCategory}
                  onChange={(e) => setNewProduct({ ...newProduct, subCategory: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Selling Price (₹) *</label>
                <input
                  type="number"
                  required
                  placeholder="1299"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Original MRP (₹)</label>
                <input
                  type="number"
                  placeholder="1899"
                  value={newProduct.originalPrice}
                  onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Fabric Composition</label>
                <input
                  type="text"
                  placeholder="100% Pure Combed Cotton"
                  value={newProduct.fabric}
                  onChange={(e) => setNewProduct({ ...newProduct, fabric: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27]">Dimensions</label>
                <input
                  type="text"
                  placeholder="108 x 108 inches"
                  value={newProduct.dimensions}
                  onChange={(e) => setNewProduct({ ...newProduct, dimensions: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-semibold text-[#332B27]">Description</label>
                <textarea
                  rows={2}
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Publish Product</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: Bank Settings */}
      {activeTab === "bank-settings" && (
        <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6 max-w-xl">
          <div className="border-b border-[#E5D9C9] pb-3">
            <h3 className="font-serif text-base font-bold text-[#332B27]">
              Direct Bank Settlement Settings
            </h3>
            <p className="text-xs text-[#665A50] font-light">
              Customer payments for {currentCompany?.name} deposit directly into this UPI ID.
            </p>
          </div>

          {bankSuccess && (
            <div className="p-3 bg-[#254C3A]/10 border border-[#254C3A]/30 text-[#254C3A] rounded-[6px] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{bankSuccess}</span>
            </div>
          )}

          <form onSubmit={handleSaveBank} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#332B27] block">Primary UPI ID (VPA) *</label>
              <input
                type="text"
                required
                value={bankForm.upiId}
                onChange={(e) => setBankForm({ ...bankForm, upiId: e.target.value })}
                className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono font-bold text-[#722F37]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#332B27] block">Bank Name *</label>
              <input
                type="text"
                required
                value={bankForm.bankName}
                onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27] block">Account Number *</label>
                <input
                  type="text"
                  required
                  value={bankForm.accountNumber}
                  onChange={(e) => setBankForm({ ...bankForm, accountNumber: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27] block">IFSC Code *</label>
                <input
                  type="text"
                  required
                  value={bankForm.ifsc}
                  onChange={(e) => setBankForm({ ...bankForm, ifsc: e.target.value })}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono uppercase"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Bank Settings</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
