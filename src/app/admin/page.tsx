  "use client";

  import { createClient } from "@/lib/client";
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
    CheckCircle2,
    AlertCircle,
    LogOut,
    ExternalLink,
    Save,
    KeyRound,
  } from "lucide-react";

  type AdminShipment = {
    id: string;
    companyId: string;
    carrier: string | null;
    trackingNumber: string | null;
    trackingUrl: string | null;
    status: string | null;
    estimatedDeliveryDate?: string | null;
    dispatchedAt?: string | null;
    deliveredAt?: string | null;
  };

  type AdminOrderListItem = Order & {
    shipments?: AdminShipment[];
  };

  type AdminOrderDetails = Order & {
    shipments: AdminShipment[];
  };

  export default function AdminPortalPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isCheckingSession, setIsCheckingSession] = useState(true);
    const [emailInput, setEmailInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [loginError, setLoginError] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);

    // Tabs: "products" | "companies" | "orders" | "password"
    const [activeTab, setActiveTab] = useState<"products" | "companies" | "orders" | "password">("products");

    // Data
    const [companies, setCompanies] = useState<Company[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<AdminOrderListItem[]>([]);
    const [loadingData, setLoadingData] = useState(false);
    const [dataLoadError, setDataLoadError] = useState("");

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
    const [selectedOrder, setSelectedOrder] = useState<AdminOrderDetails | null>(null);
    const [selectedShipmentId, setSelectedShipmentId] = useState("");
    const [isLoadingOrderDetails, setIsLoadingOrderDetails] = useState(false);
    const [isSavingCheckpoint, setIsSavingCheckpoint] = useState(false);
    const [newOrderStatus, setNewOrderStatus] = useState<OrderStatus>("PREPARING");
    const [carrierName, setCarrierName] = useState("");
    const [trackingNumber, setTrackingNumber] = useState("");
    const [checkpointTitle, setCheckpointTitle] = useState("");
    const [checkpointDesc, setCheckpointDesc] = useState("");
    const [checkpointLocation, setCheckpointLocation] = useState("");

    // Change Password Form
    const [oldPass, setOldPass] = useState("");
    const [newPass, setNewPass] = useState("");

    const fetchData = async () => {
      setLoadingData(true);
      setDataLoadError("");

      try {
        const endpoints = [
          { key: "companies", url: "/api/companies?scope=admin" },
          { key: "products", url: "/api/products?scope=admin" },
          { key: "orders", url: "/api/orders" },
        ] as const;

        const results = await Promise.all(
          endpoints.map(async (endpoint) => {
            const response = await fetch(endpoint.url, { cache: "no-store" });
            let data: any;

            try {
              data = await response.json();
            } catch {
              throw new Error(`${endpoint.key}: server returned an invalid response.`);
            }

            if (!response.ok || !data?.success) {
              throw new Error(
                `${endpoint.key}: ${data?.message || `request failed (${response.status})`}`
              );
            }

            return { key: endpoint.key, data };
          })
        );

        for (const result of results) {
          if (result.key === "companies") {
            setCompanies(Array.isArray(result.data.companies) ? result.data.companies : []);
          } else if (result.key === "products") {
            setProducts(Array.isArray(result.data.products) ? result.data.products : []);
          } else if (result.key === "orders") {
            setOrders(Array.isArray(result.data.orders) ? result.data.orders : []);
          }
        }
      } catch (error) {
        console.error("Failed to load admin data:", error);
        setDataLoadError(
          error instanceof Error
            ? error.message
            : "Unable to load dashboard data. Please try again."
        );
      } finally {
        setLoadingData(false);
      }
    };

    // Restore the admin session from Supabase's secure auth cookies.
    useEffect(() => {
      let active = true;

      const checkAdminSession = async () => {
        try {
          const res = await fetch("/api/admin/auth", {
            method: "GET",
            cache: "no-store",
          });
          const data = await res.json();

          if (!active) return;

          if (res.ok && data.success) {
            setIsAuthenticated(true);
            await fetchData();
          }
        } catch (error) {
          console.error("Admin session check failed:", error);
        } finally {
          if (active) setIsCheckingSession(false);
        }
      };

      checkAdminSession();

      return () => {
        active = false;
      };
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsVerifying(true);
      setLoginError("");

      const supabase = createClient();

      try {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: emailInput.trim(),
          password: passwordInput,
        });

        if (signInError) {
          setLoginError(signInError.message);
          return;
        }

        // A valid Supabase user is not automatically an admin.
        const res = await fetch("/api/admin/auth", {
          method: "GET",
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          await supabase.auth.signOut();
          setLoginError(data.message || "This account is not authorized as an admin.");
          return;
        }

        setIsAuthenticated(true);
        setPasswordInput("");
        await fetchData();
      } catch (error) {
        console.error("Admin login error:", error);
        setLoginError("Login connection error. Please try again.");
      } finally {
        setIsVerifying(false);
      }
    };

    const handleLogout = async () => {
      const supabase = createClient();

      try {
        const { error } = await supabase.auth.signOut();
        if (error) {
          console.error("Supabase sign-out error:", error);
        }
      } finally {
        setIsAuthenticated(false);
        setEmailInput("");
        setPasswordInput("");
        setLoginError("");
        setCompanies([]);
        setProducts([]);
        setOrders([]);
      }
    };

    const handleUploadProduct = async (e: React.FormEvent) => {
      e.preventDefault();
      const targetComp = companies.find((c) => c.id === productForm.companyId) || companies[0];

      if (!targetComp) {
        setStatusMsg({ type: "error", text: "Add an active company before uploading a product." });
        return;
      }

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
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Product upload failed.");
        }

        {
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
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to upload product.",
        });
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
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Company registration failed.");
        }

        {
          setStatusMsg({ type: "success", text: `Company "${companyForm.name}" and its payout details were saved successfully.` });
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
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to add company.",
        });
      }
    };

    const openOrderCheckpoint = async (order: Order) => {
      setIsLoadingOrderDetails(true);
      setStatusMsg(null);
      setSelectedOrder(null);
      setSelectedShipmentId("");

      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}`, {
          method: "GET",
          cache: "no-store",
        });
        const data = await res.json();

        if (!res.ok || !data.success || !data.order) {
          throw new Error(data.message || "Unable to load order details.");
        }

        const detailedOrder = data.order as AdminOrderDetails;
        const shipments = Array.isArray(detailedOrder.shipments)
          ? detailedOrder.shipments
          : [];

        if (shipments.length === 0) {
          throw new Error("This order has no shipment record to update.");
        }

        setSelectedOrder(detailedOrder);

        const firstShipment = shipments[0];
        const firstShipmentStatus = (firstShipment.status || "PENDING").toUpperCase();
        const allowedShipmentStatuses = [
          "PREPARING",
          "DISPATCHED",
          "IN_TRANSIT",
          "OUT_FOR_DELIVERY",
          "DELIVERED",
        ];

        setNewOrderStatus(
          allowedShipmentStatuses.includes(firstShipmentStatus)
            ? (firstShipmentStatus as OrderStatus)
            : "PREPARING"
        );
        setSelectedShipmentId(firstShipment.id);
        setCarrierName(firstShipment.carrier || "");
        setTrackingNumber(firstShipment.trackingNumber || "");
        setCheckpointTitle("");
        setCheckpointDesc("");
        setCheckpointLocation("");
      } catch (error) {
        setStatusMsg({
          type: "error",
          text: error instanceof Error ? error.message : "Unable to load order details.",
        });
      } finally {
        setIsLoadingOrderDetails(false);
      }
    };

    const handleShipmentSelection = (shipmentId: string) => {
      if (!selectedOrder) return;

      const shipment = selectedOrder.shipments.find(
        (item) => item.id === shipmentId
      );
      if (!shipment) return;

      const shipmentStatus = (shipment.status || "PENDING").toUpperCase();
      const allowedShipmentStatuses = [
        "PREPARING",
        "DISPATCHED",
        "IN_TRANSIT",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
      ];

      setSelectedShipmentId(shipmentId);
      setCarrierName(shipment.carrier || "");
      setTrackingNumber(shipment.trackingNumber || "");
      setCheckpointTitle("");
      setCheckpointDesc("");
      setCheckpointLocation("");
      setNewOrderStatus(
        allowedShipmentStatuses.includes(shipmentStatus)
          ? (shipmentStatus as OrderStatus)
          : "PREPARING"
      );
    };

    const handleUpdateOrderStatus = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!selectedOrder || !selectedShipmentId) return;

      if ((selectedOrder.status || "").toUpperCase() === "CANCELLED") {
        setStatusMsg({
          type: "error",
          text: "Cancelled orders cannot be updated.",
        });
        return;
      }

      const selectedShipment = selectedOrder.shipments.find(
        (shipment) => shipment.id === selectedShipmentId
      );

      if (!selectedShipment) {
        setStatusMsg({
          type: "error",
          text: "Please select a valid vendor shipment.",
        });
        return;
      }

      if (selectedOrder.payment?.status !== "PAID") {
        setStatusMsg({
          type: "error",
          text: "Shipment updates are available only after payment is confirmed.",
        });
        return;
      }

      if ((selectedShipment.status || "").toUpperCase() === "CANCELLED") {
        setStatusMsg({
          type: "error",
          text: "A cancelled shipment cannot be updated.",
        });
        return;
      }

      setIsSavingCheckpoint(true);
      try {
        const payload = {
          status: newOrderStatus,
          timelineEvent: {
            title: checkpointTitle.trim() || `Status updated to ${newOrderStatus.replace(/_/g, " ")}`,
            description: checkpointDesc.trim() || "Consignment checkpoint recorded by the administrator.",
            location: checkpointLocation.trim() || "Karur Hub",
          },
          shippingUpdates: {
            shipmentId: selectedShipmentId,
            carrier: carrierName.trim(),
            trackingNumber: trackingNumber.trim(),
            status: newOrderStatus,
          },
        };

        const res = await fetch(`/api/orders/${encodeURIComponent(selectedOrder.id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to update shipment checkpoint.");
        }

        setStatusMsg({
          type: "success",
          text: `Shipment checkpoint for order #${selectedOrder.id} saved successfully.`,
        });
        setSelectedOrder(null);
        setSelectedShipmentId("");
        setCheckpointTitle("");
        setCheckpointDesc("");
        setCheckpointLocation("");
        await fetchData();
      } catch (error) {
        setStatusMsg({
          type: "error",
          text: error instanceof Error ? error.message : "Failed to update shipment checkpoint.",
        });
      } finally {
        setIsSavingCheckpoint(false);
      }
    };

    const selectedShipment = selectedOrder?.shipments.find(
      (shipment) => shipment.id === selectedShipmentId
    );
    const isCancelledOrder =
      (selectedOrder?.status || "").toUpperCase() === "CANCELLED";

    const isSelectedShipmentEditable =
      selectedOrder?.payment?.status === "PAID" &&
      !isCancelledOrder &&
      (selectedShipment?.status || "").toUpperCase() !== "CANCELLED";

    const handleChangePassword = async (e: React.FormEvent) => {
      e.preventDefault();

      if (newPass.length < 8) {
        setStatusMsg({
          type: "error",
          text: "New password must contain at least 8 characters.",
        });
        return;
      }

      const supabase = createClient();

      try {
        // Re-authenticate the currently signed-in account before changing its password.
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user?.email) {
          setStatusMsg({
            type: "error",
            text: "Your admin session has expired. Please sign in again.",
          });
          return;
        }

        const { data: signInData, error: signInError } =
          await supabase.auth.signInWithPassword({
            email: user.email,
            password: oldPass,
          });

        if (signInError || !signInData.user || signInData.user.id !== user.id) {
          setStatusMsg({
            type: "error",
            text: "Current password is incorrect.",
          });
          return;
        }

        const { error: updateError } = await supabase.auth.updateUser({
          password: newPass,
        });

        if (updateError) {
          setStatusMsg({
            type: "error",
            text: updateError.message || "Failed to update password.",
          });
          return;
        }

        setStatusMsg({
          type: "success",
          text: "Your Supabase account password has been updated successfully.",
        });
        setOldPass("");
        setNewPass("");
      } catch (error) {
        console.error("Admin password update error:", error);
        setStatusMsg({
          type: "error",
          text: "Error changing password. Please try again.",
        });
      }
    };

    // --- LOGIN SCREEN ---
    if (isCheckingSession) {
      return (
        <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8]">
          <div className="text-sm text-[#665A50]">Checking admin session...</div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return (
        <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8]">
          <div className="w-full max-w-md bg-[#FFFFFF] rounded-[8px] p-8 border border-[#E5D9C9] shadow-sm space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-[#332B27] text-[#C5A46D] rounded-[8px] flex items-center justify-center mx-auto shadow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-serif text-2xl font-bold text-[#332B27]">
                HANDLOOM HUB Admin
              </h1>
              <p className="text-xs text-[#665A50] font-light">
                Sign in with your authorized administrator account.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27] block">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="Enter admin email..."
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#332B27] block">
                  Password
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Enter password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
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
                className="w-full py-3 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-60"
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
          </div>
        </div>
      );
    }

    // --- AUTHENTICATED DASHBOARD (Sidebar #332B27, Workspace #F7F2E8, Cards #FFFFFF) ---
    return (
      <div className="min-h-screen bg-[#F7F2E8] flex flex-col md:flex-row">
        {/* Sidebar: Exactly #332B27 with #F7F2E8 text and #722F37 active menu */}
        <aside className="w-full md:w-64 bg-[#332B27] text-[#F7F2E8] p-4 sm:p-5 md:p-6 space-y-4 md:space-y-8 shrink-0 border-b md:border-b-0 md:border-r border-[#433A35]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white">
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

            <div className="flex md:hidden items-center gap-3 shrink-0 pt-0.5">
              <Link
                href="/"
                target="_blank"
                className="text-xs text-[#E8DDCC] hover:text-white p-1.5"
                title="Live Storefront"
                aria-label="Live Storefront"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
              <button
                onClick={handleLogout}
                className="text-xs text-red-300 hover:text-red-100 p-1.5"
                title="Lock Console"
                aria-label="Lock Console"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex md:flex-col gap-2 md:gap-0 md:space-y-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setActiveTab("products")}
              className={`shrink-0 whitespace-nowrap md:w-full flex items-center gap-2 md:gap-2.5 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeTab === "products"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
              }`}
            >
              <Package className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <span>Products ({loadingData ? "…" : products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("companies")}
              className={`shrink-0 whitespace-nowrap md:w-full flex items-center gap-2 md:gap-2.5 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeTab === "companies"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
              }`}
            >
              <Building2 className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <span>Companies ({loadingData ? "…" : companies.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("orders")}
              className={`shrink-0 whitespace-nowrap md:w-full flex items-center gap-2 md:gap-2.5 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeTab === "orders"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
              }`}
            >
              <Truck className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <span>Orders & Track ({loadingData ? "…" : orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("password")}
              className={`shrink-0 whitespace-nowrap md:w-full flex items-center gap-2 md:gap-2.5 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-colors ${
                activeTab === "password"
                  ? "bg-[#722F37] text-white shadow-sm"
                  : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
              }`}
            >
              <KeyRound className="w-4 h-4 text-[#C5A46D] shrink-0" />
              <span>Master Password</span>
            </button>
          </nav>

          {/* Bottom Actions */}
          <div className="hidden md:block pt-8 border-t border-[#433A35] space-y-3">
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
        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 max-w-7xl">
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

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#665A50]">Managing:</span>
              <span className="font-bold text-[#332B27] bg-[#FFFFFF] px-2.5 py-1 rounded-[4px] border border-[#E5D9C9]">
                Kaveri • Mayil • Deccan • Vedic Crafts
              </span>
            </div>
          </div>

          {/* Dashboard data loading and retry state */}
          {dataLoadError && (
            <div className="p-3.5 rounded-[6px] text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-red-50 text-red-800 border border-red-200">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Dashboard data could not be fully loaded: {dataLoadError}</span>
              </div>
              <button
                type="button"
                onClick={fetchData}
                disabled={loadingData}
                className="shrink-0 px-3 py-1.5 rounded-[5px] bg-[#722F37] text-white font-semibold disabled:opacity-50"
              >
                {loadingData ? "Retrying..." : "Retry loading"}
              </button>
            </div>
          )}

          {loadingData && (
            <div className="p-3 rounded-[6px] text-xs bg-[#FFFFFF] border border-[#E5D9C9] text-[#665A50]">
              Loading companies, products and orders…
            </div>
          )}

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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      >
                        {companies.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Category *</label>
                      <select
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Original MRP (₹)</label>
                      <input
                        type="number"
                        placeholder="1899"
                        value={productForm.originalPrice}
                        onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Stock Units *</label>
                      <input
                        type="number"
                        required
                        value={productForm.stock}
                        onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Dimensions</label>
                      <input
                        type="text"
                        placeholder="e.g. 108 x 108 inches"
                        value={productForm.dimensions}
                        onChange={(e) => setProductForm({ ...productForm, dimensions: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Material / Weave</label>
                      <input
                        type="text"
                        placeholder="e.g. 100% Combed Cotton / 600 GSM"
                        value={productForm.fabric}
                        onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Image URL (Unsplash or Photo Link)</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={productForm.imageUrl}
                        onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <label className="text-xs font-semibold text-[#332B27]">Textile Description</label>
                      <textarea
                        rows={2}
                        placeholder="Enter fabric characteristics, yarn quality..."
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                    Active Products Catalog ({loadingData ? "Loading…" : products.length})
                  </h3>
                </div>

                {/* Mobile Card List */}
                <div className="md:hidden divide-y divide-[#E5D9C9]/60">
                  {loadingData && products.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">Loading products…</div>
                  ) : products.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">
                      {dataLoadError ? "Products could not be loaded. Use Retry loading above." : "No active products found."}
                    </div>
                  ) : products.map((p) => (
                    <div key={p.id} className="p-4 space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-[#332B27]">{p.title}</p>
                        <span className="shrink-0 px-2 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] font-semibold border border-[#E5D9C9] text-[10px]">
                          {p.category}
                        </span>
                      </div>
                      <p className="text-[#665A50] font-medium">{p.companyName}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="font-bold text-[#722F37]">₹{p.price.toLocaleString("en-IN")}</span>
                        <span className="text-[#665A50]">{p.stock} units</span>
                      </div>
                      {p.companyUpiId && (
                        <p className="font-mono text-[11px] text-[#332B27] break-all">{p.companyUpiId}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="hidden md:block overflow-x-auto">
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
                      {loadingData && products.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">Loading products…</td></tr>
                      ) : products.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">{dataLoadError ? "Products could not be loaded. Use Retry loading above." : "No active products found."}</td></tr>
                      ) : products.map((p) => (
                        <tr key={p.id} className="hover:bg-[#FAF7F1]">
                          <td className="p-3 font-semibold text-[#332B27] max-w-xs truncate">
                            {p.title}
                          </td>
                          <td className="p-3 text-[#665A50] font-medium">{p.companyName}</td>
                          <td className="p-3 whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] font-semibold border border-[#E5D9C9]">
                              {p.category}
                            </span>
                          </td>
                          <td className="p-3 font-bold text-[#722F37] whitespace-nowrap">₹{p.price.toLocaleString("en-IN")}</td>
                          <td className="p-3 text-[#665A50] whitespace-nowrap">{p.stock} units</td>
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Tagline / Specialization</label>
                      <input
                        type="text"
                        placeholder="e.g. Master Jacquard Weaves"
                        value={companyForm.tagline}
                        onChange={(e) => setCompanyForm({ ...companyForm, tagline: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">City / State</label>
                      <input
                        type="text"
                        placeholder="Salem, Tamil Nadu"
                        value={companyForm.city}
                        onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3 pt-2 border-t border-[#E5D9C9]">
                      <span className="text-xs font-bold text-[#722F37] uppercase tracking-wider block">
                        Vendor Bank & UPI Details (For Payout Setup)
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono font-bold"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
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
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono uppercase"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Account Holder Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Kaveri Handloom Weavers Society"
                        value={companyForm.accountHolderName}
                        onChange={(e) => setCompanyForm({ ...companyForm, accountHolderName: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Contact Phone</label>
                      <input
                        type="text"
                        value={companyForm.contactPhone}
                        onChange={(e) => setCompanyForm({ ...companyForm, contactPhone: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
                    Registered Weaving Houses ({loadingData ? "Loading…" : companies.length})
                  </h3>
                </div>

                {/* Mobile Card List */}
                <div className="md:hidden divide-y divide-[#E5D9C9]/60">
                  {loadingData && companies.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">Loading companies…</div>
                  ) : companies.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">
                      {dataLoadError ? "Companies could not be loaded. Use Retry loading above." : "No active companies found."}
                    </div>
                  ) : companies.map((c) => (
                    <div key={c.id} className="p-4 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#332B27]">{c.name}</span>
                        {(c.id === "comp-kaveri-weavers" || c.name.toLowerCase().includes("kaveri")) && (
                          <span className="text-[9px] uppercase tracking-wider bg-[#722F37] text-white px-1.5 py-0.5 rounded font-semibold">
                            Hub
                          </span>
                        )}
                      </div>
                      <p className="font-mono font-bold text-[#722F37] break-all">{c.bankDetails.upiId}</p>
                      <p className="text-[#665A50]">{c.bankDetails.bankName} • {c.city}, {c.state}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#332B27]">
                        <span>A/C: {c.bankDetails.accountNumber}</span>
                        <span>IFSC: {c.bankDetails.ifsc}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden md:block overflow-x-auto">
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
                      {loadingData && companies.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">Loading companies…</td></tr>
                      ) : companies.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">{dataLoadError ? "Companies could not be loaded. Use Retry loading above." : "No active companies found."}</td></tr>
                      ) : companies.map((c) => (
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
                          <td className="p-3 font-mono text-[#332B27] whitespace-nowrap">{c.bankDetails.accountNumber}</td>
                          <td className="p-3 font-mono text-[#665A50] whitespace-nowrap">{c.bankDetails.ifsc}</td>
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
                      Consignment Orders & Dispatch Log ({loadingData ? "Loading…" : orders.length})
                    </h3>
                    <p className="text-xs text-[#665A50] font-light">
                      Update checkpoints and tracking AWB numbers for customer visibility.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#E5D9C9]/50">
                  {loadingData && orders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">Loading orders…</div>
                  ) : orders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">
                      {dataLoadError ? "Orders could not be loaded. Use Retry loading above." : "No orders found."}
                    </div>
                  ) : orders.map((ord) => (
                    <div key={ord.id} className="p-4 sm:p-5 space-y-3 hover:bg-[#FAF7F1] transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                          <span className="font-mono font-bold text-xs text-[#332B27] break-all">{ord.id}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-[4px] ${
                              ord.payment?.status === "PAID"
                                ? "bg-[#254C3A]/10 text-[#254C3A]"
                                : "bg-amber-50 text-amber-800 border border-amber-200"
                            }`}
                          >
                            Payment: {ord.payment?.status || "UNKNOWN"}
                          </span>
                          <span className="text-xs text-[#665A50] font-mono break-all">
                            Ref: {ord.payment?.transactionRef || "—"}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] border border-[#E5D9C9]">
                            {ord.status.replace(/_/g, " ")}
                          </span>
                          <button
                            onClick={() => openOrderCheckpoint(ord)}
                            disabled={isLoadingOrderDetails}
                            className="px-3 py-1 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold flex items-center gap-1 shadow-sm disabled:opacity-50"
                          >
                            <Truck className="w-3.5 h-3.5 text-[#C5A46D]" />
                            <span>{isLoadingOrderDetails ? "Loading..." : "Update Checkpoint"}</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Vendor / Weaving House</span>
                          <p className="font-bold text-[#332B27]">{ord.companyName || "Vendor details unavailable"}</p>
                          {ord.payment?.upiId ? (
                            <p className="font-mono text-[#722F37] text-[11px]">{ord.payment.upiId}</p>
                          ) : null}
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Customer</span>
                          <p className="font-bold text-[#332B27]">{ord.customer?.name || "Guest"} ({ord.customer?.phone || "No phone"})</p>
                          <p className="text-[#665A50] truncate">{[ord.customer?.city, ord.customer?.state].filter(Boolean).join(", ") || "Address unavailable"}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-[#665A50] block">Consignment AWB</span>
                          <p className="font-medium text-[#332B27]">
  {ord.shipping?.carrier ||
    ord.shipments?.find((shipment) => shipment.carrier)?.carrier ||
    "Not assigned"}
</p>

<p className="font-mono text-[#665A50] text-[11px]">
  {ord.shipping?.trackingNumber ||
    ord.shipments?.find((shipment) => shipment.trackingNumber)?.trackingNumber ||
    "Tracking pending"}
</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal to update tracking */}
              {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332B27]/70 backdrop-blur-sm animate-fadeIn">
                  <div className="bg-[#FFFFFF] rounded-[8px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 border border-[#E5D9C9] shadow-2xl">
                    <div className="flex items-center justify-between gap-3 border-b border-[#E5D9C9] pb-3">
                      <div className="min-w-0">
                        <h3 className="font-serif text-base font-bold text-[#332B27] break-all">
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
                        <label className="text-xs font-semibold text-[#332B27] block">Vendor Shipment:</label>
                        <select
                          value={selectedShipmentId}
                          onChange={(e) => handleShipmentSelection(e.target.value)}
                          required
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px]"
                        >
                          {selectedOrder.shipments.map((shipment) => {
                            const company = companies.find((item) => item.id === shipment.companyId);
                            return (
                              <option key={shipment.id} value={shipment.id}>
                                {company?.name || shipment.companyId} — {shipment.status || "Pending"}
                              </option>
                            );
                          })}
                        </select>
                        <p className="text-[10px] text-[#665A50]">
                          Shipment ID: <span className="font-mono">{selectedShipmentId}</span>
                        </p>
                      </div>

                      {isCancelledOrder ? (
                        <div className="p-3 rounded-[6px] border border-red-300 bg-red-50 text-red-800 text-xs">
                          This order has been cancelled. Shipment updates are disabled.
                        </div>
                      ) : (selectedShipment?.status || "").toUpperCase() === "CANCELLED" ? (
                        <div className="p-3 rounded-[6px] border border-red-300 bg-red-50 text-red-800 text-xs">
                          This vendor shipment has been cancelled. Shipment updates are disabled.
                        </div>
                      ) : selectedOrder.payment?.status === "FAILED" ? (
                        <div className="p-3 rounded-[6px] border border-red-300 bg-red-50 text-red-800 text-xs">
                          Payment failed. Shipment updates are unavailable.
                        </div>
                      ) : selectedOrder.payment?.status as string === "REFUNDED" ? (
                        <div className="p-3 rounded-[6px] border border-amber-300 bg-amber-50 text-amber-900 text-xs">
                          Payment has been refunded. Shipment updates are unavailable.
                        </div>
                      ) : selectedOrder.payment?.status !== "PAID" ? (
                        <div className="p-3 rounded-[6px] border border-amber-300 bg-amber-50 text-amber-900 text-xs">
                          Payment is pending. Shipment details are read-only until payment is confirmed.
                        </div>
                      ) : selectedOrder.shipments.length > 1 ? (
                        <div className="p-3 rounded-[6px] border border-green-300 bg-green-50 text-green-900 text-xs">
                          Multiple vendor shipments detected. You are updating only the selected vendor's shipment. Other vendor shipments remain independent.
                        </div>
                      ) : null}

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Fulfillment Stage:</label>
                        {isCancelledOrder ||
                        (selectedShipment?.status || "").toUpperCase() === "CANCELLED" ? (
                          <div className="w-full bg-red-50 px-3 py-2 text-xs border border-red-200 rounded-[6px] font-semibold text-red-700">
                            Cancelled
                          </div>
                        ) : (
                          <select
                            value={newOrderStatus}
                            onChange={(e) => setNewOrderStatus(e.target.value as OrderStatus)}
                            disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-semibold disabled:bg-gray-100 disabled:text-gray-500"
                          >
                            <option value="PREPARING">Preparing & Quality Check</option>
                            <option value="DISPATCHED">Dispatched with Courier</option>
                            <option value="IN_TRANSIT">In Transit (Hub Checkpoint)</option>
                            <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                            <option value="DELIVERED">Delivered</option>
                          </select>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Courier Carrier:</label>
                          <input
                            type="text"
                            value={carrierName}
                            onChange={(e) => setCarrierName(e.target.value)}
                            disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                            placeholder="Carrier not assigned"
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] disabled:bg-gray-100 disabled:text-gray-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Consignment / AWB No:</label>
                          <input
                            type="text"
                            value={trackingNumber}
                            onChange={(e) => setTrackingNumber(e.target.value)}
                            disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                            placeholder="Not assigned"
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono disabled:bg-gray-100 disabled:text-gray-500"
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
                          disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] disabled:bg-gray-100 disabled:text-gray-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Checkpoint Description:</label>
                        <textarea
                          rows={2}
                          placeholder="e.g. Package handed to India Post Speed Post."
                          value={checkpointDesc}
                          onChange={(e) => setCheckpointDesc(e.target.value)}
                          disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] disabled:bg-gray-100 disabled:text-gray-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Checkpoint Location:</label>
                        <input
                          type="text"
                          placeholder="e.g. Karur Hub"
                          value={checkpointLocation}
                          onChange={(e) => setCheckpointLocation(e.target.value)}
                          disabled={!isSelectedShipmentEditable || isSavingCheckpoint}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] disabled:bg-gray-100 disabled:text-gray-500"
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
                          disabled={
                            isSavingCheckpoint ||
                            !selectedShipmentId ||
                            !isSelectedShipmentEditable
                          }
                          className="px-5 py-2 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSavingCheckpoint ? "Saving..." : "Save Checkpoint"}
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
                  <span>Change Admin Password</span>
                </h3>
                <p className="text-xs text-[#665A50] font-light">
                  Update the password for your Supabase administrator account.
                </p>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#332B27] block">Current Password *</label>
                  <input
                    type="password"
                    required
                    autoComplete="current-password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#332B27] block">New Password *</label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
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
