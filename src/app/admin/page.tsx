  "use client";

  import { createClient } from "@/lib/client";
  import React, { useState, useEffect, useRef } from "react";
  import Link from "next/link";
  import CustomerEnquiriesPanel, {
    type ContactEnquiry,
  } from "@/components/admin/CustomerEnquiriesPanel";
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
    Store,
    RefreshCw,
    Save,
    KeyRound,
    Upload,
    X,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
    Mail,
    MessageSquare,
    Search,
    Ban,
  } from "lucide-react";

  type AdminCompany = Company & {
    isActive?: boolean;
  };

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
    const [resetEmailInput, setResetEmailInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [adminEmail, setAdminEmail] = useState("");
    const [loginError, setLoginError] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [forgotPasswordMode, setForgotPasswordMode] = useState(false);
    const [resetEmailSent, setResetEmailSent] = useState("");
    const [isSendingResetEmail, setIsSendingResetEmail] = useState(false);

    // Tabs: "products" | "companies" | "orders" | "enquiries" | "password"
    const [activeTab, setActiveTab] = useState<
      "products" | "companies" | "orders" | "enquiries" | "password"
    >("products");

    // Data
    const [companies, setCompanies] = useState<AdminCompany[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<AdminOrderListItem[]>([]);
    const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
    const [loadingData, setLoadingData] = useState(false);
    const [dataLoadError, setDataLoadError] = useState("");
    const [uploadingField, setUploadingField] = useState<
      "productImage" | "companyLogo" | "companyBanner" | null
    >(null);
    const [editingProductId, setEditingProductId] = useState<string | null>(null);
    const [editingCompanyId, setEditingCompanyId] = useState<string | null>(null);
    const [deletingProductId, setDeletingProductId] = useState<string | null>(null);
    const [deletingCompanyId, setDeletingCompanyId] = useState<string | null>(null);
    const productFormRef = useRef<HTMLDivElement | null>(null);
    const companyFormRef = useRef<HTMLDivElement | null>(null);

    // Notifications
    const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

    useEffect(() => {
      if (statusMsg?.type !== "success") return;
      const timer = setTimeout(() => setStatusMsg(null), 4000);
      return () => clearTimeout(timer);
    }, [statusMsg]);

    // --- FORM STATES ---
    // Product Form
    const [productForm, setProductForm] = useState({
      companyId: "",
      title: "",
      category: "",
      subCategory: "",
      price: "",
      originalPrice: "",
      discountPercentage: "",
      stock: "",
      fabric: "",
      loomType: "",
      craftTimeDays: "",
      originState: "",
      artisanName: "",
      zariType: "",
      giCertified: false,
      dimensions: "",
      washCare: "",
      featured: false,
      isActive: true,
      images: [] as string[],
      description: "",
    });

    // Company Form
    const [companyForm, setCompanyForm] = useState({
      name: "",
      slug: "",
      tagline: "",
      description: "",
      city: "",
      state: "",
      registeredYear: "",
      artisanCount: "",
      specialties: "",
      logo: "",
      bannerImage: "",
      contactPhone: "",
      contactEmail: "",
      address: "",
      verified: true,
      isActive: true,
      accountHolderName: "",
      bankName: "",
      accountNumber: "",
      ifsc: "",
      upiId: "",
      merchantCode: "",
    });

    // Order Fulfillment Update & Admin Order Management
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

    const [orderStatusFilter, setOrderStatusFilter] = useState<
      "ALL" | "ACTIVE" | "PAYMENT_PENDING" | "DELIVERED" | "CANCELLED"
    >("ALL");
    const [orderSearchQuery, setOrderSearchQuery] = useState("");
    const [editingOrder, setEditingOrder] = useState<AdminOrderListItem | null>(null);
    const [editOrderForm, setEditOrderForm] = useState({
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      paymentStatus: "PENDING",
      paymentRef: "",
    });
    const [isSavingOrderEdit, setIsSavingOrderEdit] = useState(false);
    const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(null);
    const [deletingOrderId, setDeletingOrderId] = useState<string | null>(null);

    // Change Password Form
    const [oldPass, setOldPass] = useState("");
    const [newPass, setNewPass] = useState("");
    const [confirmNewPass, setConfirmNewPass] = useState("");
    const [showChangePasswords, setShowChangePasswords] = useState(false);
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [isSendingTabResetEmail, setIsSendingTabResetEmail] = useState(false);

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

        // Load customer enquiries for the dedicated tab and sidebar badge.
        const enquiriesRes = await fetch("/api/contact", { cache: "no-store" });
        let enquiriesData: any = null;
        try {
          enquiriesData = await enquiriesRes.json();
        } catch {
          enquiriesData = null;
        }
        if (enquiriesRes.ok && enquiriesData?.success && Array.isArray(enquiriesData.messages)) {
          setEnquiries(enquiriesData.messages);
        } else {
          setDataLoadError((prev) =>
            prev
              ? `${prev} | enquiries: ${enquiriesData?.message || enquiriesRes.status}`
              : `enquiries: ${enquiriesData?.message || `request failed (${enquiriesRes.status})`}`
          );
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
      if (typeof window !== "undefined") {
        const tabParam = new URLSearchParams(window.location.search).get("tab");
        if (
          tabParam === "products" ||
          tabParam === "companies" ||
          tabParam === "orders" ||
          tabParam === "enquiries" ||
          tabParam === "password"
        ) {
          setActiveTab(tabParam);
        }
      }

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
            setAdminEmail(data.user?.email || "");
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
        setAdminEmail(data.user?.email || emailInput.trim());
        setPasswordInput("");
        await fetchData();
      } catch (error) {
        console.error("Admin login error:", error);
        setLoginError("Login connection error. Please try again.");
      } finally {
        setIsVerifying(false);
      }
    };

    const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const targetEmail = resetEmailInput.trim();
      if (!targetEmail) {
        setLoginError("Enter your administrator email address.");
        return;
      }

      setIsSendingResetEmail(true);
      setLoginError("");
      setResetEmailSent("");

      try {
        const supabase = createClient();
        const redirectTo = `${window.location.origin}/admin/reset-password`;
        const { error } = await supabase.auth.resetPasswordForEmail(targetEmail, {
          redirectTo,
        });

        if (error) {
          setLoginError(error.message || "Unable to send password reset email.");
          return;
        }

        setResetEmailSent(
          `If an admin account exists for ${targetEmail}, a password recovery link has been sent. Open the link in your inbox to set a new password.`
        );
      } catch (error) {
        console.error("Forgot password error:", error);
        setLoginError("Unable to send reset email right now. Please try again.");
      } finally {
        setIsSendingResetEmail(false);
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
        setAdminEmail("");
        setEmailInput("");
        setResetEmailInput("");
        setPasswordInput("");
        setLoginError("");
        setResetEmailSent("");
        setForgotPasswordMode(false);
        setCompanies([]);
        setProducts([]);
        setOrders([]);
        setEnquiries([]);
      }
    };

    const handleImageFileUpload = async (
      file: File | undefined,
      folder: "companies" | "products",
      target: "productImage" | "companyLogo" | "companyBanner"
    ) => {
      if (!file) return;

      setUploadingField(target);
      setStatusMsg(null);

      try {
        const body = new FormData();
        body.append("file", file);
        body.append("folder", folder);

        const res = await fetch("/api/upload", {
          method: "POST",
          body,
        });
        const data = await res.json();

        if (!res.ok || !data.success || !data.url) {
          throw new Error(data.message || "Unable to upload image.");
        }

        if (target === "productImage") {
          setProductForm((prev) => ({
            ...prev,
            images: [...prev.images, data.url],
          }));
        } else if (target === "companyLogo") {
          setCompanyForm((prev) => ({ ...prev, logo: data.url }));
        } else {
          setCompanyForm((prev) => ({ ...prev, bannerImage: data.url }));
        }
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Image upload failed.",
        });
      } finally {
        setUploadingField(null);
      }
    };

    const handleProductImagesUpload = async (files: FileList | null) => {
      if (!files || files.length === 0) return;
      for (const file of Array.from(files)) {
        await handleImageFileUpload(file, "products", "productImage");
      }
    };

    const resetProductForm = () => {
      setProductForm({
        companyId: "",
        title: "",
        category: "",
        subCategory: "",
        price: "",
        originalPrice: "",
        discountPercentage: "",
        stock: "",
        fabric: "",
        loomType: "",
        craftTimeDays: "",
        originState: "",
        artisanName: "",
        zariType: "",
        giCertified: false,
        dimensions: "",
        washCare: "",
        featured: false,
        isActive: true,
        images: [],
        description: "",
      });
      setEditingProductId(null);
    };

    const resetCompanyForm = () => {
      setCompanyForm({
        name: "",
        slug: "",
        tagline: "",
        description: "",
        city: "",
        state: "",
        registeredYear: "",
        artisanCount: "",
        specialties: "",
        logo: "",
        bannerImage: "",
        contactPhone: "",
        contactEmail: "",
        address: "",
        verified: true,
        isActive: true,
        accountHolderName: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
        upiId: "",
        merchantCode: "",
      });
      setEditingCompanyId(null);
    };

    const handleEditProduct = (p: Product) => {
      setStatusMsg(null);
      setEditingProductId(p.id);
      setProductForm({
        companyId: p.companyId || "",
        title: p.title || "",
        category: p.category || "",
        subCategory: p.subCategory || "",
        price: p.price !== undefined ? String(p.price) : "",
        originalPrice: p.originalPrice !== undefined ? String(p.originalPrice) : "",
        discountPercentage:
          p.discountPercentage !== undefined && p.discountPercentage > 0
            ? String(p.discountPercentage)
            : "",
        stock: p.stock !== undefined ? String(p.stock) : "",
        fabric: p.weaveDetails?.fabric || "",
        loomType: p.weaveDetails?.loomType || "",
        craftTimeDays:
          p.weaveDetails?.craftTimeDays && p.weaveDetails.craftTimeDays > 0
            ? String(p.weaveDetails.craftTimeDays)
            : "",
        originState: p.weaveDetails?.originState || "",
        artisanName: p.weaveDetails?.artisanName || "",
        zariType: p.weaveDetails?.zariType || "",
        giCertified: Boolean(p.weaveDetails?.giCertified),
        dimensions: p.dimensions || "",
        washCare: p.washCare || "",
        featured: Boolean(p.featured),
        isActive: p.isActive !== false,
        images: Array.isArray(p.images) ? [...p.images] : [],
        description: p.description || "",
      });
      productFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleDeleteProduct = async (p: Product) => {
      if (
        !window.confirm(
          `Deactivate product "${p.title}"? It will be hidden from the storefront catalog.`
        )
      ) {
        return;
      }

      setDeletingProductId(p.id);
      setStatusMsg(null);
      try {
        const res = await fetch(`/api/products/${encodeURIComponent(p.id)}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Unable to delete product.");
        }
        if (editingProductId === p.id) {
          resetProductForm();
        }
        setStatusMsg({
          type: "success",
          text: `Product "${p.title}" marked as inactive.`,
        });
        await fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to delete product.",
        });
      } finally {
        setDeletingProductId(null);
      }
    };

    const handleUploadProduct = async (e: React.FormEvent) => {
      e.preventDefault();
      const targetComp = companies.find(
        (c) => c.id === productForm.companyId && (c.isActive !== false || Boolean(editingProductId))
      );

      if (!targetComp) {
        setStatusMsg({ type: "error", text: "Select an active weaving company." });
        return;
      }

      if (!productForm.category.trim()) {
        setStatusMsg({ type: "error", text: "Select a product category." });
        return;
      }

      const isEditing = Boolean(editingProductId);
      const endpoint = isEditing
        ? `/api/products/${encodeURIComponent(editingProductId as string)}`
        : "/api/products";

      try {
        const computedOriginalPrice =
          productForm.originalPrice.trim() !== ""
            ? Number(productForm.originalPrice)
            : Number(productForm.price);
        const computedDiscount =
          productForm.discountPercentage.trim() !== ""
            ? Number(productForm.discountPercentage)
            : computedOriginalPrice > Number(productForm.price) && computedOriginalPrice > 0
              ? Math.round(
                  ((computedOriginalPrice - Number(productForm.price)) /
                    computedOriginalPrice) *
                    10000
                ) / 100
              : 0;

        const res = await fetch(endpoint, {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            companyId: targetComp.id,
            title: productForm.title,
            category: productForm.category,
            subCategory: productForm.subCategory,
            price: Number(productForm.price),
            originalPrice: computedOriginalPrice,
            discountPercentage: computedDiscount,
            stock: productForm.stock.trim() !== "" ? Number(productForm.stock) : 0,
            images: productForm.images,
            description: productForm.description,
            weaveDetails: {
              fabric: productForm.fabric,
              loomType: productForm.loomType,
              craftTimeDays:
                productForm.craftTimeDays.trim() !== ""
                  ? Number(productForm.craftTimeDays)
                  : 0,
              originState: productForm.originState,
              giCertified: productForm.giCertified,
              artisanName: productForm.artisanName,
              zariType: productForm.zariType,
            },
            dimensions: productForm.dimensions,
            washCare: productForm.washCare,
            featured: productForm.featured,
            isActive: productForm.isActive,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(
            data.message || (isEditing ? "Product update failed." : "Product upload failed.")
          );
        }

        const savedTitle = productForm.title;
        resetProductForm();
        setStatusMsg({
          type: "success",
          text: isEditing
            ? `Product "${savedTitle}" updated successfully!`
            : `Product "${savedTitle}" uploaded successfully!`,
        });
        fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to save product.",
        });
      }
    };

    const handleEditCompany = (c: AdminCompany) => {
      setStatusMsg(null);
      setEditingCompanyId(c.id);
      setCompanyForm({
        name: c.name || "",
        slug: c.slug || "",
        tagline: c.tagline || "",
        description: c.description || "",
        city: c.city || "",
        state: c.state || "",
        registeredYear: c.registeredYear ? String(c.registeredYear) : "",
        artisanCount: c.artisanCount !== undefined && c.artisanCount !== null ? String(c.artisanCount) : "",
        specialties: Array.isArray(c.specialties) ? c.specialties.join(", ") : "",
        logo: c.logo || "",
        bannerImage: c.bannerImage || "",
        contactPhone: c.contactPhone || "",
        contactEmail: c.contactEmail || "",
        address: c.address || "",
        verified: Boolean(c.verified),
        isActive: c.isActive !== false,
        accountHolderName: c.bankDetails?.accountHolderName || "",
        bankName: c.bankDetails?.bankName || "",
        accountNumber: c.bankDetails?.accountNumber || "",
        ifsc: c.bankDetails?.ifsc || "",
        upiId: c.bankDetails?.upiId || "",
        merchantCode: c.bankDetails?.merchantCode || "",
      });
      companyFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleDeleteCompany = async (c: AdminCompany) => {
      if (
        !window.confirm(
          `Deactivate company "${c.name}"? It will be hidden from the public suppliers directory.`
        )
      ) {
        return;
      }

      setDeletingCompanyId(c.id);
      setStatusMsg(null);
      try {
        const res = await fetch(`/api/companies/${encodeURIComponent(c.id)}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Unable to deactivate company.");
        }
        if (editingCompanyId === c.id) {
          resetCompanyForm();
        }
        setStatusMsg({
          type: "success",
          text: `Company "${c.name}" marked as inactive.`,
        });
        await fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to deactivate company.",
        });
      } finally {
        setDeletingCompanyId(null);
      }
    };

    const handleUploadCompany = async (e: React.FormEvent) => {
      e.preventDefault();
      const isEditing = Boolean(editingCompanyId);
      const endpoint = isEditing
        ? `/api/companies/${encodeURIComponent(editingCompanyId as string)}`
        : "/api/companies";

      try {
        const res = await fetch(endpoint, {
          method: isEditing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: companyForm.name,
            slug: companyForm.slug,
            tagline: companyForm.tagline,
            description: companyForm.description,
            city: companyForm.city,
            state: companyForm.state,
            registeredYear: companyForm.registeredYear,
            artisanCount: companyForm.artisanCount,
            specialties: companyForm.specialties
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
            logo: companyForm.logo,
            bannerImage: companyForm.bannerImage,
            contactPhone: companyForm.contactPhone,
            contactEmail: companyForm.contactEmail,
            address: companyForm.address,
            verified: companyForm.verified,
            isActive: companyForm.isActive,
            bankDetails: {
              accountHolderName: companyForm.accountHolderName || companyForm.name,
              bankName: companyForm.bankName,
              accountNumber: companyForm.accountNumber,
              ifsc: companyForm.ifsc,
              upiId: companyForm.upiId,
              merchantCode: companyForm.merchantCode,
            },
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(
            data.message || (isEditing ? "Company update failed." : "Company registration failed.")
          );
        }

        const savedName = companyForm.name;
        resetCompanyForm();
        setStatusMsg({
          type: "success",
          text: isEditing
            ? `Company "${savedName}" and its payout details were updated successfully.`
            : `Company "${savedName}" and its payout details were saved successfully.`,
        });
        fetchData();
        setTimeout(() => setStatusMsg(null), 4000);
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to save company.",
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

    const openEditOrderModal = (order: AdminOrderListItem) => {
      setStatusMsg(null);
      setEditingOrder(order);
      setEditOrderForm({
        name: order.customer?.name || "",
        email: order.customer?.email || "",
        phone: order.customer?.phone || "",
        address: order.customer?.address || "",
        city: order.customer?.city || "",
        state: order.customer?.state || "",
        pincode: order.customer?.pincode || "",
        paymentStatus: (order.payment?.status || "PENDING").toUpperCase(),
        paymentRef: order.payment?.transactionRef || "",
      });
    };

    const handleSaveOrderEdit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!editingOrder) return;

      setIsSavingOrderEdit(true);
      setStatusMsg(null);

      try {
        const res = await fetch(
          `/api/orders/${encodeURIComponent(editingOrder.id)}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              action: "EDIT_ORDER",
              customer: {
                name: editOrderForm.name,
                email: editOrderForm.email,
                phone: editOrderForm.phone,
                address: editOrderForm.address,
                city: editOrderForm.city,
                state: editOrderForm.state,
                pincode: editOrderForm.pincode,
              },
              paymentStatus: editOrderForm.paymentStatus,
              paymentRef: editOrderForm.paymentRef,
            }),
          }
        );

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to update order.");
        }

        setEditingOrder(null);
        setStatusMsg({
          type: "success",
          text: `Order #${editingOrder.id} updated successfully.`,
        });
        await fetchData();
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to update order.",
        });
      } finally {
        setIsSavingOrderEdit(false);
      }
    };

    const handleCancelOrder = async (order: AdminOrderListItem) => {
      if (
        !window.confirm(
          `Cancel and mark order #${order.id} as inactive? Its shipments will be cancelled and customer tracking will show Cancelled.`
        )
      ) {
        return;
      }

      setCancellingOrderId(order.id);
      setStatusMsg(null);
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "CANCEL" }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Unable to cancel order.");
        }

        if (selectedOrder?.id === order.id) {
          setSelectedOrder(null);
        }
        setStatusMsg({
          type: "success",
          text: `Order #${order.id} marked as cancelled / inactive.`,
        });
        await fetchData();
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to cancel order.",
        });
      } finally {
        setCancellingOrderId(null);
      }
    };

    const handleDeleteOrder = async (order: AdminOrderListItem) => {
      if (
        !window.confirm(
          `Permanently delete order #${order.id} (${order.customer?.name || "Guest"}) and all its line items, shipments, and timeline records? This cannot be undone.`
        )
      ) {
        return;
      }

      setDeletingOrderId(order.id);
      setStatusMsg(null);
      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Unable to delete order.");
        }

        if (selectedOrder?.id === order.id) setSelectedOrder(null);
        if (editingOrder?.id === order.id) setEditingOrder(null);
        setStatusMsg({
          type: "success",
          text: `Order #${order.id} deleted permanently.`,
        });
        await fetchData();
      } catch (err) {
        setStatusMsg({
          type: "error",
          text: err instanceof Error ? err.message : "Failed to delete order.",
        });
      } finally {
        setDeletingOrderId(null);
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
      setStatusMsg(null);

      if (newPass.length < 8) {
        setStatusMsg({
          type: "error",
          text: "New password must contain at least 8 characters.",
        });
        return;
      }

      if (newPass !== confirmNewPass) {
        setStatusMsg({
          type: "error",
          text: "New password and confirm password do not match.",
        });
        return;
      }

      if (oldPass && oldPass === newPass) {
        setStatusMsg({
          type: "error",
          text: "New password must be different from your current password.",
        });
        return;
      }

      setIsUpdatingPassword(true);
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
            text: "Current password is incorrect. Use \"Forgot current password?\" below to reset via email.",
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
          text: "Your Supabase administrator password has been updated successfully.",
        });
        setOldPass("");
        setNewPass("");
        setConfirmNewPass("");
      } catch (error) {
        console.error("Admin password update error:", error);
        setStatusMsg({
          type: "error",
          text: "Error changing password. Please try again.",
        });
      } finally {
        setIsUpdatingPassword(false);
      }
    };

    const handleSendSignedInResetEmail = async () => {
      setStatusMsg(null);
      setIsSendingTabResetEmail(true);
      const supabase = createClient();

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        const targetEmail = user?.email || adminEmail;
        if (userError || !targetEmail) {
          setStatusMsg({
            type: "error",
            text: "Could not detect your signed-in admin email. Please sign in again.",
          });
          return;
        }

        const redirectTo = `${window.location.origin}/admin/reset-password`;
        const { error } = await supabase.auth.resetPasswordForEmail(targetEmail, {
          redirectTo,
        });

        if (error) {
          setStatusMsg({
            type: "error",
            text: error.message || "Failed to send password reset email.",
          });
          return;
        }

        setStatusMsg({
          type: "success",
          text: `Password reset email sent to ${targetEmail}. Open the link in your inbox to set a new password without the old one.`,
        });
      } catch (error) {
        console.error("Signed-in reset email error:", error);
        setStatusMsg({
          type: "error",
          text: "Error sending recovery email. Please try again.",
        });
      } finally {
        setIsSendingTabResetEmail(false);
      }
    };

    const newEnquiriesCount = enquiries.filter(
      (msg) => (msg.status || "NEW").toUpperCase() === "NEW"
    ).length;

    const switchAdminTab = (
      tab: "products" | "companies" | "orders" | "enquiries" | "password"
    ) => {
      setActiveTab(tab);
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
                {forgotPasswordMode ? (
                  <Mail className="w-5 h-5" />
                ) : (
                  <Lock className="w-5 h-5" />
                )}
              </div>
              <h1 className="font-serif text-2xl font-bold text-[#332B27]">
                {forgotPasswordMode ? "Reset Admin Password" : "HANDLOOM HUB Admin"}
              </h1>
              <p className="text-xs text-[#665A50] font-light">
                {forgotPasswordMode
                  ? "Enter your administrator email to receive a password recovery link."
                  : "Sign in with your authorized administrator account."}
              </p>
            </div>

            {forgotPasswordMode ? (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#332B27] block">
                    Admin Email
                  </label>
                  <input
                    key="forgot-password-email"
                    type="email"
                    required
                    autoComplete="off"
                    placeholder="Enter admin email..."
                    value={resetEmailInput}
                    onChange={(e) => setResetEmailInput(e.target.value)}
                    className="w-full bg-[#FFFFFF] px-3.5 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                  />
                </div>

                {loginError && (
                  <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-[6px] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                {resetEmailSent && (
                  <div className="p-3 bg-[#254C3A]/10 border border-[#254C3A]/30 text-[#254C3A] text-xs rounded-[6px] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{resetEmailSent}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingResetEmail}
                  className="w-full py-3 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[8px] text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>
                    {isSendingResetEmail ? "Sending Recovery Email..." : "Send Recovery Link"}
                  </span>
                </button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotPasswordMode(false);
                      setLoginError("");
                      setResetEmailSent("");
                    }}
                    className="text-xs text-[#665A50] hover:text-[#722F37] hover:underline font-medium"
                  >
                    Back to Admin Sign In
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#332B27] block">
                    Admin Email
                  </label>
                  <input
                    key="login-admin-email"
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
                  <div className="flex items-center justify-between gap-2">
                    <label className="text-xs font-semibold text-[#332B27] block">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmailInput(emailInput.trim());
                        setForgotPasswordMode(true);
                        setLoginError("");
                        setResetEmailSent("");
                      }}
                      className="text-[11px] font-semibold text-[#722F37] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="Enter password..."
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className="w-full bg-[#FFFFFF] pl-3.5 pr-10 py-2.5 text-base sm:text-sm border border-[#E5D9C9] rounded-[6px] focus:ring-1 focus:ring-[#722F37] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword((prev) => !prev)}
                      aria-label={showLoginPassword ? "Hide password" : "Show password"}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#665A50] hover:text-[#332B27] p-1"
                    >
                      {showLoginPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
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
            )}
          </div>
        </div>
      );
    }

    // --- AUTHENTICATED DASHBOARD (Sidebar #332B27, Workspace #F7F2E8, Cards #FFFFFF) ---
    return (
      <div className="min-h-screen bg-[#F7F2E8] flex flex-col md:flex-row">
        {/* Sidebar: Sticky beneath the compact header so navigation stays visible while scrolling */}
        <aside className="sticky top-14 sm:top-16 z-30 w-full md:w-64 md:self-start md:h-[calc(100vh-4rem)] md:overflow-y-auto md:flex md:flex-col md:justify-between bg-[#332B27] text-[#F7F2E8] p-4 sm:p-5 md:p-6 space-y-4 md:space-y-6 shrink-0 border-b md:border-b-0 md:border-r border-[#433A35] shadow-md">
          <div className="space-y-4 md:space-y-6">
            {/* Brand Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-full overflow-hidden bg-white p-0.5 border border-[#C5A46D] shrink-0 shadow-sm">
                  <img
                    src="/logo.jpg"
                    alt="HANDLOOM HUB"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-serif text-base md:text-lg font-bold tracking-tight text-white block leading-tight truncate">
                    HANDLOOM HUB
                  </span>
                  <p className="text-[10px] text-[#C5A46D] uppercase tracking-[0.14em] mt-0.5 font-semibold truncate">
                    Admin Workspace
                  </p>
                </div>
              </div>

              <div className="flex md:hidden items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={fetchData}
                  disabled={loadingData}
                  className="text-xs text-[#E8DDCC] hover:text-white p-1.5 rounded-[6px] hover:bg-[#433A35] disabled:opacity-50"
                  title="Refresh Data"
                  aria-label="Refresh Data"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`} />
                </button>
                <Link
                  href="/"
                  className="text-xs text-[#E8DDCC] hover:text-white p-1.5 rounded-[6px] hover:bg-[#433A35]"
                  title="Live Storefront"
                  aria-label="Live Storefront"
                >
                  <Store className="w-4 h-4" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-xs text-red-300 hover:text-red-100 p-1.5 rounded-[6px] hover:bg-[#433A35]"
                  title="Lock Console"
                  aria-label="Lock Console"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="space-y-1.5">
              <span className="hidden md:block text-[10px] uppercase tracking-[0.18em] text-[#A99C94] font-semibold px-1 pb-1">
                Management
              </span>
              <nav className="flex md:flex-col gap-2 md:gap-1.5 overflow-x-auto pb-1 md:pb-0">
                <button
                  onClick={() => switchAdminTab("products")}
                  className={`shrink-0 whitespace-nowrap md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeTab === "products"
                      ? "bg-[#722F37] text-white shadow-sm ring-1 ring-[#C5A46D]/40"
                      : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Package className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span>Products</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      activeTab === "products"
                        ? "bg-black/25 text-white"
                        : "bg-[#433A35] text-[#E8DDCC]"
                    }`}
                  >
                    {loadingData ? "…" : products.length}
                  </span>
                </button>

                <button
                  onClick={() => switchAdminTab("companies")}
                  className={`shrink-0 whitespace-nowrap md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeTab === "companies"
                      ? "bg-[#722F37] text-white shadow-sm ring-1 ring-[#C5A46D]/40"
                      : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span>Companies</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      activeTab === "companies"
                        ? "bg-black/25 text-white"
                        : "bg-[#433A35] text-[#E8DDCC]"
                    }`}
                  >
                    {loadingData ? "…" : companies.length}
                  </span>
                </button>

                <button
                  onClick={() => switchAdminTab("orders")}
                  className={`shrink-0 whitespace-nowrap md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeTab === "orders"
                      ? "bg-[#722F37] text-white shadow-sm ring-1 ring-[#C5A46D]/40"
                      : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span>Orders & Track</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      activeTab === "orders"
                        ? "bg-black/25 text-white"
                        : "bg-[#433A35] text-[#E8DDCC]"
                    }`}
                  >
                    {loadingData ? "…" : orders.length}
                  </span>
                </button>

                <button
                  onClick={() => switchAdminTab("enquiries")}
                  className={`shrink-0 whitespace-nowrap md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeTab === "enquiries"
                      ? "bg-[#722F37] text-white shadow-sm ring-1 ring-[#C5A46D]/40"
                      : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <MessageSquare className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span>Enquiries</span>
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      activeTab === "enquiries"
                        ? "bg-black/25 text-white"
                        : newEnquiriesCount > 0
                          ? "bg-[#722F37] text-white"
                          : "bg-[#433A35] text-[#E8DDCC]"
                    }`}
                  >
                    {loadingData ? "…" : enquiries.length}
                  </span>
                </button>

                <button
                  onClick={() => switchAdminTab("password")}
                  className={`shrink-0 whitespace-nowrap md:w-full flex items-center justify-between gap-2 px-3 md:px-3.5 py-2 md:py-2.5 rounded-[6px] text-xs uppercase tracking-wider font-semibold transition-all ${
                    activeTab === "password"
                      ? "bg-[#722F37] text-white shadow-sm ring-1 ring-[#C5A46D]/40"
                      : "text-[#E8DDCC] hover:bg-[#433A35] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <KeyRound className="w-4 h-4 text-[#C5A46D] shrink-0" />
                    <span>Master Password</span>
                  </span>
                </button>
              </nav>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="hidden md:block pt-4 border-t border-[#4A403A] space-y-2">
            <button
              type="button"
              onClick={fetchData}
              disabled={loadingData}
              className="w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-xs text-[#E8DDCC] hover:bg-[#433A35] hover:text-white transition-colors font-medium disabled:opacity-50"
            >
              <span>{loadingData ? "Syncing Data..." : "Refresh Data"}</span>
              <RefreshCw className={`w-3.5 h-3.5 text-[#C5A46D] ${loadingData ? "animate-spin" : ""}`} />
            </button>
            <Link
              href="/"
              className="w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-xs text-[#E8DDCC] hover:bg-[#433A35] hover:text-white transition-colors font-medium"
            >
              <span>View Storefront</span>
              <Store className="w-3.5 h-3.5 text-[#C5A46D]" />
            </Link>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between px-3 py-2 rounded-[6px] text-xs text-red-300 hover:bg-red-950/40 hover:text-red-100 transition-colors font-medium"
            >
              <span>Lock Console</span>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>

        {/* Main Workspace Area (Ivory #F7F2E8, Cards #FFFFFF) */}
        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 md:p-10 space-y-6 sm:space-y-8 max-w-7xl">
          {/* Workspace Top Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5D9C9]">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#722F37] block">
                Admin Operations
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#332B27]">
                {activeTab === "products" && "Upload & Manage Products"}
                {activeTab === "companies" && "Participating Companies & Bank Accounts"}
                {activeTab === "orders" && "Consignment Orders & Checkpoints"}
                {activeTab === "enquiries" && "Customer Enquiries & Replies"}
                {activeTab === "password" && "Security Configuration"}
              </h2>
            </div>

            <div className="grid grid-cols-3 bg-[#FFFFFF] border border-[#E5D9C9] rounded-[8px] px-3 sm:px-4 py-2.5 shadow-sm text-center shrink-0">
              <div className="px-2 sm:px-3">
                <span className="text-base sm:text-lg font-bold text-[#332B27] block leading-tight">
                  {loadingData ? "…" : products.filter((p) => p.isActive !== false).length}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#665A50] font-semibold block mt-0.5 whitespace-nowrap">
                  Active Items
                </span>
              </div>
              <div className="px-2 sm:px-3 border-x border-[#E5D9C9]">
                <span className="text-base sm:text-lg font-bold text-[#722F37] block leading-tight">
                  {loadingData ? "…" : companies.filter((c) => c.isActive !== false).length}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#665A50] font-semibold block mt-0.5 whitespace-nowrap">
                  Suppliers
                </span>
              </div>
              <div className="px-2 sm:px-3">
                <span className="text-base sm:text-lg font-bold text-[#254C3A] block leading-tight">
                  {loadingData
                    ? "…"
                    : orders.filter(
                        (o) =>
                          !["DELIVERED", "CANCELLED"].includes(
                            (o.status || "").toUpperCase()
                          )
                      ).length}
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#665A50] font-semibold block mt-0.5 whitespace-nowrap">
                  Live Orders
                </span>
              </div>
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
              {/* Upload / Edit Product Card */}
              <div
                ref={productFormRef}
                className="scroll-mt-20 sm:scroll-mt-24 bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6"
              >
                <div className="border-b border-[#E5D9C9] pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#332B27]">
                      {editingProductId ? "Edit Textile Product" : "Add New Textile Product"}
                    </h3>
                    <p className="text-xs text-[#665A50] font-light">
                      {editingProductId
                        ? "Update product details, stock, pricing, or status directly in the database."
                        : "Specify category (Bedsheet, Towels, Floor mat) and assign to a participating weavers society."}
                    </p>
                  </div>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={resetProductForm}
                      className="px-3 py-1.5 rounded-[6px] border border-[#E5D9C9] text-xs font-semibold text-[#665A50] hover:bg-[#FAF7F1] flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Cancel Edit</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleUploadProduct} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Weaving Company *</label>
                      <select
                        required
                        value={productForm.companyId}
                        onChange={(e) => setProductForm({ ...productForm, companyId: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      >
                        <option value="">Select weaving company...</option>
                        {companies
                          .filter((c) => c.isActive !== false || c.id === productForm.companyId)
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Category *</label>
                      <select
                        required
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      >
                        <option value="">Select category...</option>
                        <option value="Bedsheet">Bedsheet</option>
                        <option value="Towels">Towels</option>
                        <option value="Floor mat">Floor mat</option>
                        {productForm.category &&
                          !["Bedsheet", "Towels", "Floor mat"].includes(productForm.category) && (
                            <option value={productForm.category}>{productForm.category}</option>
                          )}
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
                        step="0.01"
                        min={0}
                        required
                        placeholder="e.g. 1299"
                        value={productForm.price}
                        onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Original MRP (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        placeholder="e.g. 1899 (defaults to price)"
                        value={productForm.originalPrice}
                        onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Discount % (auto if blank)</label>
                      <input
                        type="number"
                        step="0.01"
                        min={0}
                        max={100}
                        placeholder="e.g. 15"
                        value={productForm.discountPercentage}
                        onChange={(e) => setProductForm({ ...productForm, discountPercentage: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Stock Units *</label>
                      <input
                        type="number"
                        min={0}
                        required
                        placeholder="e.g. 25"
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
                      <label className="text-xs font-semibold text-[#332B27]">Wash Care</label>
                      <input
                        type="text"
                        placeholder="e.g. Machine wash cold gentle"
                        value={productForm.washCare}
                        onChange={(e) => setProductForm({ ...productForm, washCare: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <label className="text-xs font-semibold text-[#332B27]">
                        Upload Product Photos (multiple supported)
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="cursor-pointer bg-[#FAF7F1] hover:bg-[#F2EAE0] border border-dashed border-[#C5A46D] rounded-[6px] px-4 py-2 text-xs text-[#332B27] font-medium inline-flex items-center justify-center gap-2 transition-colors">
                          <Upload className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                          <span>
                            {uploadingField === "productImage"
                              ? "Uploading photo..."
                              : productForm.images.length > 0
                              ? `Add more photos (${productForm.images.length} selected)`
                              : "Choose image files"}
                          </span>
                          <input
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            disabled={uploadingField === "productImage"}
                            onChange={(e) => {
                              handleProductImagesUpload(e.target.files);
                              e.target.value = "";
                            }}
                            className="sr-only"
                          />
                        </label>
                        {productForm.images.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className="relative w-12 h-12 rounded-[4px] overflow-hidden border border-[#E5D9C9] shrink-0 bg-[#FAF7F1]"
                          >
                            <img src={url} alt={`Product photo ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setProductForm((prev) => ({
                                  ...prev,
                                  images: prev.images.filter((_, i) => i !== idx),
                                }))
                              }
                              aria-label="Remove product image"
                              className="absolute top-0 right-0 bg-[#1A1412]/80 text-white p-0.5"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:col-span-3 pt-2 border-t border-[#E5D9C9]">
                      <span className="text-xs font-bold text-[#722F37] uppercase tracking-wider block">
                        Weave & Craft Details (weave_details)
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Material / Weave</label>
                      <input
                        type="text"
                        placeholder="e.g. 100% Combed Cotton (220 TC)"
                        value={productForm.fabric}
                        onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Loom Type</label>
                      <input
                        type="text"
                        placeholder="e.g. Pit Loom / Frame Loom"
                        value={productForm.loomType}
                        onChange={(e) => setProductForm({ ...productForm, loomType: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Craft Time (Days)</label>
                      <input
                        type="number"
                        min={0}
                        placeholder="e.g. 4"
                        value={productForm.craftTimeDays}
                        onChange={(e) => setProductForm({ ...productForm, craftTimeDays: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Origin State</label>
                      <input
                        type="text"
                        placeholder="e.g. Tamil Nadu"
                        value={productForm.originState}
                        onChange={(e) => setProductForm({ ...productForm, originState: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Artisan / Unit Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Master Weavers Unit"
                        value={productForm.artisanName}
                        onChange={(e) => setProductForm({ ...productForm, artisanName: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Zari / Border Type</label>
                      <input
                        type="text"
                        placeholder="e.g. Pure Zari / Contrast Border"
                        value={productForm.zariType}
                        onChange={(e) => setProductForm({ ...productForm, zariType: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3 flex flex-wrap items-center gap-6 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#332B27] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={productForm.giCertified}
                          onChange={(e) => setProductForm({ ...productForm, giCertified: e.target.checked })}
                          className="rounded border-[#E5D9C9] text-[#722F37]"
                        />
                        <span>GI Certified</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#332B27] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={productForm.featured}
                          onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                          className="rounded border-[#E5D9C9] text-[#722F37]"
                        />
                        <span>Featured</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#332B27] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={productForm.isActive}
                          onChange={(e) => setProductForm({ ...productForm, isActive: e.target.checked })}
                          className="rounded border-[#E5D9C9] text-[#722F37]"
                        />
                        <span>Active</span>
                      </label>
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

                  <div className="pt-2 flex flex-wrap justify-end gap-3">
                    {editingProductId && (
                      <button
                        type="button"
                        onClick={resetProductForm}
                        className="px-5 py-2.5 bg-[#FAF7F1] hover:bg-[#F2EAE0] text-[#332B27] border border-[#E5D9C9] rounded-[8px] text-xs uppercase tracking-wider font-semibold"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={uploadingField !== null}
                      className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] disabled:opacity-60 text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
                    >
                      {editingProductId ? (
                        <Save className="w-4 h-4 text-[#C5A46D]" />
                      ) : (
                        <PlusCircle className="w-4 h-4 text-[#C5A46D]" />
                      )}
                      <span>
                        {editingProductId ? "Save Product Changes" : "Upload & Publish Textile"}
                      </span>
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
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={p.images?.[0] || "/handloom-sketch.jpg"}
                            alt={p.title}
                            className="w-9 h-9 rounded-[4px] object-cover border border-[#E5D9C9] shrink-0"
                          />
                          <p className="font-semibold text-[#332B27]">{p.title}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {p.featured && (
                            <span className="px-1.5 py-0.5 rounded-[4px] bg-[#C5A46D]/20 text-[#722F37] font-semibold text-[9px] uppercase">
                              Featured
                            </span>
                          )}
                          {p.isActive === false && (
                            <span className="px-1.5 py-0.5 rounded-[4px] bg-gray-200 text-gray-700 font-semibold text-[9px] uppercase">
                              Inactive
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] font-semibold border border-[#E5D9C9] text-[10px]">
                            {p.category}
                          </span>
                        </div>
                      </div>
                      <p className="text-[#665A50] font-medium">{p.companyName}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="font-bold text-[#722F37]">₹{p.price.toLocaleString("en-IN")}</span>
                        <span className="text-[#665A50]">{p.stock} units</span>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-[#E5D9C9]/60">
                        <button
                          type="button"
                          onClick={() => handleEditProduct(p)}
                          className="flex-1 px-3 py-1.5 rounded-[6px] border border-[#C5A46D] bg-[#FAF7F1] text-[#332B27] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#F2EAE0]"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#722F37]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingProductId === p.id}
                          onClick={() => handleDeleteProduct(p)}
                          className="flex-1 px-3 py-1.5 rounded-[6px] border border-red-200 bg-red-50 text-red-700 font-semibold flex items-center justify-center gap-1.5 hover:bg-red-100 disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{deletingProductId === p.id ? "Removing..." : "Delete"}</span>
                        </button>
                      </div>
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
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5D9C9]/50">
                      {loadingData && products.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">Loading products…</td></tr>
                      ) : products.length === 0 ? (
                        <tr><td colSpan={6} className="p-6 text-center text-[#665A50]">{dataLoadError ? "Products could not be loaded. Use Retry loading above." : "No active products found."}</td></tr>
                      ) : products.map((p) => (
                        <tr key={p.id} className="hover:bg-[#FAF7F1]">
                          <td className="p-3 font-semibold text-[#332B27] max-w-xs">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={p.images?.[0] || "/handloom-sketch.jpg"}
                                alt={p.title}
                                className="w-8 h-8 rounded-[4px] object-cover border border-[#E5D9C9] shrink-0"
                              />
                              <span className="truncate">{p.title}</span>
                              {p.featured && (
                                <span className="shrink-0 px-1.5 py-0.5 rounded bg-[#C5A46D]/20 text-[#722F37] text-[9px] font-semibold uppercase">
                                  Featured
                                </span>
                              )}
                              {p.isActive === false && (
                                <span className="shrink-0 px-1.5 py-0.5 rounded bg-gray-200 text-gray-700 text-[9px] font-semibold uppercase">
                                  Inactive
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-3 text-[#665A50] font-medium">{p.companyName}</td>
                          <td className="p-3 whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#F7F2E8] text-[#722F37] font-semibold border border-[#E5D9C9]">
                              {p.category}
                            </span>
                          </td>
                          <td className="p-3 font-bold text-[#722F37] whitespace-nowrap">₹{p.price.toLocaleString("en-IN")}</td>
                          <td className="p-3 text-[#665A50] whitespace-nowrap">{p.stock} units</td>
                          <td className="p-3 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleEditProduct(p)}
                                title="Edit product"
                                className="px-2.5 py-1 rounded-[5px] border border-[#C5A46D] bg-[#FAF7F1] text-[#332B27] hover:bg-[#F2EAE0] font-semibold inline-flex items-center gap-1"
                              >
                                <Pencil className="w-3 h-3 text-[#722F37]" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                disabled={deletingProductId === p.id}
                                onClick={() => handleDeleteProduct(p)}
                                title="Deactivate product"
                                className="px-2.5 py-1 rounded-[5px] border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 font-semibold inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{deletingProductId === p.id ? "..." : "Delete"}</span>
                              </button>
                            </div>
                          </td>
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
              {/* Add / Edit Company Form */}
              <div
                ref={companyFormRef}
                className="scroll-mt-20 sm:scroll-mt-24 bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-6"
              >
                <div className="border-b border-[#E5D9C9] pb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#332B27]">
                      {editingCompanyId ? "Edit Weaving Company" : "Register Weaving Company"}
                    </h3>
                    <p className="text-xs text-[#665A50] font-light">
                      {editingCompanyId
                        ? "Update society profile, logo/banner, active status, and bank payout details in the database."
                        : "Add new partner company with official bank details for direct UPI routing."}
                    </p>
                  </div>
                  {editingCompanyId && (
                    <button
                      type="button"
                      onClick={resetCompanyForm}
                      className="px-3 py-1.5 rounded-[6px] border border-[#E5D9C9] text-xs font-semibold text-[#665A50] hover:bg-[#FAF7F1] flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Cancel Edit</span>
                    </button>
                  )}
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
                      <label className="text-xs font-semibold text-[#332B27]">Slug (auto if blank)</label>
                      <input
                        type="text"
                        placeholder="e.g. kaveri-weavers"
                        value={companyForm.slug}
                        onChange={(e) => setCompanyForm({ ...companyForm, slug: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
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
                      <label className="text-xs font-semibold text-[#332B27]">City</label>
                      <input
                        type="text"
                        placeholder="e.g. Karur"
                        value={companyForm.city}
                        onChange={(e) => setCompanyForm({ ...companyForm, city: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">State</label>
                      <input
                        type="text"
                        placeholder="e.g. Tamil Nadu"
                        value={companyForm.state}
                        onChange={(e) => setCompanyForm({ ...companyForm, state: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Registered Year</label>
                      <input
                        type="number"
                        min={1800}
                        max={new Date().getFullYear() + 1}
                        placeholder="e.g. 2011"
                        value={companyForm.registeredYear}
                        onChange={(e) => setCompanyForm({ ...companyForm, registeredYear: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Artisan Count</label>
                      <input
                        type="number"
                        min={0}
                        placeholder="e.g. 140"
                        value={companyForm.artisanCount}
                        onChange={(e) => setCompanyForm({ ...companyForm, artisanCount: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-[#332B27]">Specialties (comma-separated)</label>
                      <input
                        type="text"
                        placeholder="e.g. Cotton Bedsheets, Terry Towels, Floor Mats"
                        value={companyForm.specialties}
                        onChange={(e) => setCompanyForm({ ...companyForm, specialties: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Contact Phone</label>
                      <input
                        type="text"
                        placeholder="+91 94432 10987"
                        value={companyForm.contactPhone}
                        onChange={(e) => setCompanyForm({ ...companyForm, contactPhone: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Contact Email</label>
                      <input
                        type="email"
                        placeholder="orders@society.org"
                        value={companyForm.contactEmail}
                        onChange={(e) => setCompanyForm({ ...companyForm, contactEmail: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">Upload Logo</label>
                      <div className="flex items-center gap-2">
                        <label className="flex-1 cursor-pointer bg-[#FAF7F1] hover:bg-[#F2EAE0] border border-dashed border-[#C5A46D] rounded-[6px] px-3 py-2 text-xs text-[#332B27] font-medium flex items-center justify-center gap-2 transition-colors">
                          <Upload className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                          <span className="truncate">
                            {uploadingField === "companyLogo"
                              ? "Uploading logo..."
                              : companyForm.logo
                              ? "Replace logo"
                              : "Choose logo"}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            disabled={uploadingField === "companyLogo"}
                            onChange={(e) => {
                              handleImageFileUpload(e.target.files?.[0], "companies", "companyLogo");
                              e.target.value = "";
                            }}
                            className="sr-only"
                          />
                        </label>
                        {companyForm.logo && (
                          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E5D9C9] shrink-0 bg-white">
                            <img src={companyForm.logo} alt="Logo preview" className="w-full h-full object-contain" />
                            <button
                              type="button"
                              onClick={() => setCompanyForm({ ...companyForm, logo: "" })}
                              aria-label="Remove logo"
                              className="absolute top-0 right-0 bg-[#1A1412]/80 text-white p-0.5 rounded-full"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-[#332B27]">Upload Banner Photo</label>
                      <div className="flex items-center gap-2">
                        <label className="flex-1 cursor-pointer bg-[#FAF7F1] hover:bg-[#F2EAE0] border border-dashed border-[#C5A46D] rounded-[6px] px-3 py-2 text-xs text-[#332B27] font-medium flex items-center justify-center gap-2 transition-colors">
                          <Upload className="w-3.5 h-3.5 text-[#722F37] shrink-0" />
                          <span className="truncate">
                            {uploadingField === "companyBanner"
                              ? "Uploading banner..."
                              : companyForm.bannerImage
                              ? "Replace banner photo"
                              : "Choose banner image"}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            disabled={uploadingField === "companyBanner"}
                            onChange={(e) => {
                              handleImageFileUpload(e.target.files?.[0], "companies", "companyBanner");
                              e.target.value = "";
                            }}
                            className="sr-only"
                          />
                        </label>
                        {companyForm.bannerImage && (
                          <div className="relative w-16 h-10 rounded-[4px] overflow-hidden border border-[#E5D9C9] shrink-0 bg-[#FAF7F1]">
                            <img src={companyForm.bannerImage} alt="Banner preview" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => setCompanyForm({ ...companyForm, bannerImage: "" })}
                              aria-label="Remove banner"
                              className="absolute top-0 right-0 bg-[#1A1412]/80 text-white p-0.5"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5 sm:col-span-1 flex items-end gap-4 pb-1">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#332B27] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={companyForm.verified}
                          onChange={(e) => setCompanyForm({ ...companyForm, verified: e.target.checked })}
                          className="rounded border-[#E5D9C9] text-[#722F37]"
                        />
                        <span>Verified</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#332B27] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={companyForm.isActive}
                          onChange={(e) => setCompanyForm({ ...companyForm, isActive: e.target.checked })}
                          className="rounded border-[#E5D9C9] text-[#722F37]"
                        />
                        <span>Active</span>
                      </label>
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <label className="text-xs font-semibold text-[#332B27]">Registered Address</label>
                      <input
                        type="text"
                        placeholder="Full society/company address"
                        value={companyForm.address}
                        onChange={(e) => setCompanyForm({ ...companyForm, address: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <label className="text-xs font-semibold text-[#332B27]">Company Description</label>
                      <textarea
                        rows={2}
                        placeholder="Describe weaving heritage, cluster specialties, and artisan collective background..."
                        value={companyForm.description}
                        onChange={(e) => setCompanyForm({ ...companyForm, description: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3 pt-2 border-t border-[#E5D9C9]">
                      <span className="text-xs font-bold text-[#722F37] uppercase tracking-wider block">
                        Vendor Bank & UPI Details (For Payout Setup)
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">
                        Company UPI ID (VPA) {(!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)) ? "*" : ""}
                      </label>
                      <input
                        type="text"
                        required={!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)}
                        placeholder="e.g. kaveriweavers@sbi"
                        value={companyForm.upiId}
                        onChange={(e) => setCompanyForm({ ...companyForm, upiId: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono font-bold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">
                        Bank Name & Branch {(!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)) ? "*" : ""}
                      </label>
                      <input
                        type="text"
                        required={!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)}
                        placeholder="e.g. State Bank of India, Karur"
                        value={companyForm.bankName}
                        onChange={(e) => setCompanyForm({ ...companyForm, bankName: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">
                        Account Number {(!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)) ? "*" : ""}
                      </label>
                      <input
                        type="text"
                        required={!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)}
                        placeholder="e.g. 50200084120934"
                        value={companyForm.accountNumber}
                        onChange={(e) => setCompanyForm({ ...companyForm, accountNumber: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#332B27]">
                        IFSC Code {(!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)) ? "*" : ""}
                      </label>
                      <input
                        type="text"
                        required={!editingCompanyId || Boolean(companyForm.upiId || companyForm.bankName || companyForm.accountNumber || companyForm.ifsc)}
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
                      <label className="text-xs font-semibold text-[#332B27]">Merchant Code (optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. SBIKAV9210"
                        value={companyForm.merchantCode}
                        onChange={(e) => setCompanyForm({ ...companyForm, merchantCode: e.target.value })}
                        className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap justify-end gap-3">
                    {editingCompanyId && (
                      <button
                        type="button"
                        onClick={resetCompanyForm}
                        className="px-5 py-2.5 bg-[#FAF7F1] hover:bg-[#F2EAE0] text-[#332B27] border border-[#E5D9C9] rounded-[8px] text-xs uppercase tracking-wider font-semibold"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={uploadingField !== null}
                      className="px-6 py-2.5 bg-[#722F37] hover:bg-[#5e262c] disabled:opacity-60 text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center gap-2"
                    >
                      <Save className="w-4 h-4 text-[#C5A46D]" />
                      <span>
                        {editingCompanyId ? "Save Company Changes" : "Save & Onboard Company"}
                      </span>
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
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={c.logo || "/logo.jpg"}
                            alt={c.name}
                            className="w-7 h-7 rounded-full object-contain bg-white border border-[#E5D9C9] shrink-0"
                          />
                          <span className="font-bold text-[#332B27] truncate">{c.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {c.isActive === false && (
                            <span className="text-[9px] uppercase tracking-wider bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-semibold">
                              Inactive
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="font-mono font-bold text-[#722F37] break-all">{c.bankDetails.upiId}</p>
                      {c.bankDetails.bankName && (
                        <p className="text-[#665A50]">{c.bankDetails.bankName}</p>
                      )}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#332B27]">
                        <span>A/C: {c.bankDetails.accountNumber}</span>
                        <span>IFSC: {c.bankDetails.ifsc}</span>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-[#E5D9C9]/60">
                        <button
                          type="button"
                          onClick={() => handleEditCompany(c)}
                          className="flex-1 px-3 py-1.5 rounded-[6px] border border-[#C5A46D] bg-[#FAF7F1] text-[#332B27] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#F2EAE0]"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[#722F37]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          disabled={deletingCompanyId === c.id}
                          onClick={() => handleDeleteCompany(c)}
                          className="flex-1 px-3 py-1.5 rounded-[6px] border border-red-200 bg-red-50 text-red-700 font-semibold flex items-center justify-center gap-1.5 hover:bg-red-100 disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{deletingCompanyId === c.id ? "Removing..." : "Delete"}</span>
                        </button>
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
                        <th className="p-3 text-right">Actions</th>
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
                            <div className="flex items-center gap-2.5">
                              <img
                                src={c.logo || "/logo.jpg"}
                                alt={c.name}
                                className="w-7 h-7 rounded-full object-contain bg-white border border-[#E5D9C9] shrink-0"
                              />
                              <span>{c.name}</span>
                              {c.isActive === false && (
                                <span className="text-[9px] uppercase tracking-wider bg-gray-200 text-gray-700 px-1.5 py-0.5 rounded font-semibold">
                                  Inactive
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-3 font-mono font-bold text-[#722F37]">{c.bankDetails.upiId}</td>
                          <td className="p-3 text-[#665A50]">{c.bankDetails.bankName}</td>
                          <td className="p-3 font-mono text-[#332B27] whitespace-nowrap">{c.bankDetails.accountNumber}</td>
                          <td className="p-3 font-mono text-[#665A50] whitespace-nowrap">{c.bankDetails.ifsc}</td>
                          <td className="p-3 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleEditCompany(c)}
                                title="Edit company"
                                className="px-2.5 py-1 rounded-[5px] border border-[#C5A46D] bg-[#FAF7F1] text-[#332B27] hover:bg-[#F2EAE0] font-semibold inline-flex items-center gap-1"
                              >
                                <Pencil className="w-3 h-3 text-[#722F37]" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                disabled={deletingCompanyId === c.id}
                                onClick={() => handleDeleteCompany(c)}
                                title="Deactivate company"
                                className="px-2.5 py-1 rounded-[5px] border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 font-semibold inline-flex items-center gap-1"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{deletingCompanyId === c.id ? "..." : "Delete"}</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ORDERS & LIVE TRACKING CHECKPOINTS */}
          {activeTab === "orders" && (() => {
            const q = orderSearchQuery.trim().toLowerCase();
            const orderCounts = {
              ALL: orders.length,
              ACTIVE: orders.filter(
                (o) =>
                  !["DELIVERED", "CANCELLED"].includes(
                    (o.status || "").toUpperCase()
                  )
              ).length,
              PAYMENT_PENDING: orders.filter(
                (o) => (o.status || "").toUpperCase() === "PAYMENT_PENDING"
              ).length,
              DELIVERED: orders.filter(
                (o) => (o.status || "").toUpperCase() === "DELIVERED"
              ).length,
              CANCELLED: orders.filter(
                (o) => (o.status || "").toUpperCase() === "CANCELLED"
              ).length,
            };

            const filteredOrders = orders.filter((ord) => {
              const st = (ord.status || "").toUpperCase();
              if (orderStatusFilter === "ACTIVE" && ["DELIVERED", "CANCELLED"].includes(st)) {
                return false;
              }
              if (
                orderStatusFilter !== "ALL" &&
                orderStatusFilter !== "ACTIVE" &&
                st !== orderStatusFilter
              ) {
                return false;
              }
              if (!q) return true;
              return [
                ord.id,
                ord.customer?.name,
                ord.customer?.phone,
                ord.customer?.email,
                ord.companyName,
                ord.payment?.transactionRef,
              ]
                .filter(Boolean)
                .some((v) => String(v).toLowerCase().includes(q));
            });

            return (
            <div className="space-y-6">
              {/* Filter & Search Bar */}
              <div className="bg-[#FFFFFF] p-4 rounded-[8px] border border-[#E5D9C9] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: "ALL", label: "All" },
                      { key: "ACTIVE", label: "Active" },
                      { key: "PAYMENT_PENDING", label: "Pending Payment" },
                      { key: "DELIVERED", label: "Delivered" },
                      { key: "CANCELLED", label: "Cancelled / Inactive" },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => setOrderStatusFilter(chip.key)}
                      className={`px-3 py-1.5 rounded-[6px] text-[11px] font-semibold uppercase tracking-wider border transition-colors ${
                        orderStatusFilter === chip.key
                          ? "bg-[#722F37] text-white border-[#722F37]"
                          : "bg-[#FAF7F1] text-[#332B27] border-[#E5D9C9] hover:bg-[#F2EAE0]"
                      }`}
                    >
                      {chip.label} ({orderCounts[chip.key]})
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <input
                    type="text"
                    placeholder="Search Order ID, customer, phone..."
                    value={orderSearchQuery}
                    onChange={(e) => setOrderSearchQuery(e.target.value)}
                    className="w-full bg-[#FAF7F2] pl-9 pr-3 py-2 text-base sm:text-xs text-[#1A1412] placeholder-[#665A50] border border-[#E5D9C9] rounded-[6px] focus:outline-none focus:border-[#722F37]"
                  />
                  <Search className="w-3.5 h-3.5 text-[#665A50] absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="bg-[#FFFFFF] rounded-[8px] border border-[#E5D9C9] overflow-hidden shadow-sm">
                <div className="p-4 bg-[#FAF7F1] border-b border-[#E5D9C9] flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#332B27]">
                      Consignment Orders & Dispatch Log ({loadingData ? "Loading…" : filteredOrders.length})
                    </h3>
                    <p className="text-xs text-[#665A50] font-light">
                      Edit delivery/payment details, update shipment checkpoints, or cancel/delete orders.
                    </p>
                  </div>
                </div>

                <div className="divide-y divide-[#E5D9C9]/50">
                  {loadingData && orders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">Loading orders…</div>
                  ) : filteredOrders.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#665A50]">
                      {dataLoadError
                        ? "Orders could not be loaded. Use Retry loading above."
                        : "No orders match this filter."}
                    </div>
                  ) : filteredOrders.map((ord) => {
                    const isOrderCancelled = (ord.status || "").toUpperCase() === "CANCELLED";
                    const isOrderDelivered = (ord.status || "").toUpperCase() === "DELIVERED";
                    return (
                    <div key={ord.id} className="p-4 sm:p-5 space-y-3 hover:bg-[#FAF7F1] transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                          <span className="font-mono font-bold text-xs text-[#332B27] break-all">{ord.id}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-[4px] ${
                              ord.payment?.status === "PAID"
                                ? "bg-[#254C3A]/10 text-[#254C3A]"
                                : ord.payment?.status === "FAILED"
                                  ? "bg-red-50 text-red-700 border border-red-200"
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
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-[4px] border ${
                              isOrderCancelled
                                ? "bg-gray-100 text-gray-600 border-gray-300"
                                : "bg-[#F7F2E8] text-[#722F37] border-[#E5D9C9]"
                            }`}
                          >
                            {ord.status.replace(/_/g, " ")}
                          </span>
                          <button
                            type="button"
                            onClick={() => openEditOrderModal(ord)}
                            className="px-2.5 py-1 rounded-[6px] border border-[#C5A46D] bg-[#FAF7F1] text-[#332B27] hover:bg-[#F2EAE0] text-xs font-semibold inline-flex items-center gap-1"
                          >
                            <Pencil className="w-3 h-3 text-[#722F37]" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openOrderCheckpoint(ord)}
                            disabled={isLoadingOrderDetails}
                            className="px-3 py-1 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold inline-flex items-center gap-1 shadow-sm disabled:opacity-50"
                          >
                            <Truck className="w-3.5 h-3.5 text-[#C5A46D]" />
                            <span>{isLoadingOrderDetails ? "Loading..." : "Checkpoint"}</span>
                          </button>
                          {!isOrderCancelled && !isOrderDelivered && (
                            <button
                              type="button"
                              disabled={cancellingOrderId === ord.id}
                              onClick={() => handleCancelOrder(ord)}
                              title="Cancel / Mark Inactive"
                              className="px-2.5 py-1 rounded-[6px] border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1"
                            >
                              <Ban className="w-3 h-3" />
                              <span>{cancellingOrderId === ord.id ? "..." : "Cancel"}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={deletingOrderId === ord.id}
                            onClick={() => handleDeleteOrder(ord)}
                            title="Delete Order Permanently"
                            className="px-2.5 py-1 rounded-[6px] border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 text-xs font-semibold inline-flex items-center gap-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>{deletingOrderId === ord.id ? "..." : "Delete"}</span>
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
                    );
                  })}
                </div>
              </div>

              {/* Modal to Edit Customer Details & Payment Status */}
              {editingOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#332B27]/70 backdrop-blur-sm animate-fadeIn">
                  <div className="bg-[#FFFFFF] rounded-[8px] max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 border border-[#E5D9C9] shadow-2xl">
                    <div className="flex items-center justify-between gap-3 border-b border-[#E5D9C9] pb-3">
                      <div className="min-w-0">
                        <h3 className="font-serif text-base font-bold text-[#332B27] break-all">
                          Edit Order #{editingOrder.id}
                        </h3>
                        <p className="text-xs text-[#665A50]">
                          Update delivery contact details or confirm payment status.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingOrder(null)}
                        className="text-[#665A50] hover:text-[#332B27] text-sm font-bold"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSaveOrderEdit} className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Customer Name *</label>
                          <input
                            type="text"
                            required
                            value={editOrderForm.name}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, name: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Phone Number *</label>
                          <input
                            type="text"
                            required
                            value={editOrderForm.phone}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, phone: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Customer Email</label>
                        <input
                          type="email"
                          value={editOrderForm.email}
                          onChange={(e) => setEditOrderForm({ ...editOrderForm, email: e.target.value })}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-[#332B27] block">Delivery Address *</label>
                        <textarea
                          rows={2}
                          required
                          value={editOrderForm.address}
                          onChange={(e) => setEditOrderForm({ ...editOrderForm, address: e.target.value })}
                          className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">City *</label>
                          <input
                            type="text"
                            required
                            value={editOrderForm.city}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, city: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">State *</label>
                          <input
                            type="text"
                            required
                            value={editOrderForm.state}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, state: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Pincode *</label>
                          <input
                            type="text"
                            required
                            pattern="\d{6}"
                            value={editOrderForm.pincode}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, pincode: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E5D9C9]">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Payment Status</label>
                          <select
                            value={editOrderForm.paymentStatus}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, paymentStatus: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-xs border border-[#E5D9C9] rounded-[6px] font-semibold"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="PAID">PAID (Unlock Tracking)</option>
                            <option value="FAILED">FAILED</option>
                            <option value="REFUNDED">REFUNDED</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#332B27] block">Transaction / UTR Ref</label>
                          <input
                            type="text"
                            placeholder="Optional payment reference"
                            value={editOrderForm.paymentRef}
                            onChange={(e) => setEditOrderForm({ ...editOrderForm, paymentRef: e.target.value })}
                            className="w-full bg-[#FFFFFF] px-3 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px] font-mono"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingOrder(null)}
                          className="px-4 py-2 bg-[#F7F2E8] text-[#332B27] rounded-[6px] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingOrderEdit}
                          className="px-5 py-2 bg-[#722F37] hover:bg-[#5e262c] text-white rounded-[6px] text-xs font-semibold shadow-sm disabled:opacity-50"
                        >
                          {isSavingOrderEdit ? "Saving..." : "Save Order Changes"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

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
            );
          })()}

          {/* TAB 4: CUSTOMER ENQUIRIES & REPLIES */}
          {activeTab === "enquiries" && (
            <CustomerEnquiriesPanel
              enquiries={enquiries}
              setEnquiries={setEnquiries}
              loadingData={loadingData}
              onStatusMsg={setStatusMsg}
            />
          )}

          {/* TAB 5: CHANGE ADMIN PASSWORD */}
          {activeTab === "password" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start max-w-4xl">
              <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-5">
                <div className="border-b border-[#E5D9C9] pb-3 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#332B27] flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-[#722F37]" />
                      <span>Change Admin Password</span>
                    </h3>
                    <p className="text-xs text-[#665A50] font-light mt-0.5">
                      {adminEmail
                        ? `Signed in as ${adminEmail}`
                        : "Update the password for your Supabase administrator account."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowChangePasswords((prev) => !prev)}
                    className="text-[11px] font-semibold text-[#722F37] hover:underline flex items-center gap-1 shrink-0"
                  >
                    {showChangePasswords ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show</span>
                      </>
                    )}
                  </button>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#332B27] block">
                      Current Password *
                    </label>
                    <input
                      type={showChangePasswords ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      placeholder="Enter current password"
                      value={oldPass}
                      onChange={(e) => setOldPass(e.target.value)}
                      className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#332B27] block">
                      New Password *
                    </label>
                    <input
                      type={showChangePasswords ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Minimum 8 characters"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#332B27] block">
                      Confirm New Password *
                    </label>
                    <input
                      type={showChangePasswords ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      placeholder="Re-enter new password"
                      value={confirmNewPass}
                      onChange={(e) => setConfirmNewPass(e.target.value)}
                      className="w-full bg-[#FFFFFF] px-3.5 py-2 text-base sm:text-xs border border-[#E5D9C9] rounded-[6px]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isUpdatingPassword}
                      className="px-5 py-2.5 bg-[#722F37] hover:bg-[#5e262c] disabled:opacity-60 text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm"
                    >
                      {isUpdatingPassword ? "Updating Password..." : "Update Password"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Forgot Current Password Card */}
              <div className="bg-[#FAF7F1] p-6 sm:p-8 rounded-[8px] border border-[#E5D9C9] shadow-sm space-y-4">
                <div className="border-b border-[#E5D9C9] pb-3">
                  <h3 className="font-serif text-base font-bold text-[#332B27] flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#722F37]" />
                    <span>Forgot Current Password?</span>
                  </h3>
                  <p className="text-xs text-[#665A50] font-light mt-0.5">
                    If you cannot remember your current password, we will email a secure recovery link to your administrator inbox so you can reset it directly.
                  </p>
                </div>

                {adminEmail && (
                  <p className="text-xs text-[#332B27] leading-relaxed">
                    Recovery link will be sent to your signed-in account:{" "}
                    <span className="font-mono font-bold text-[#722F37] break-all">
                      {adminEmail}
                    </span>
                  </p>
                )}

                <button
                  type="button"
                  disabled={isSendingTabResetEmail}
                  onClick={handleSendSignedInResetEmail}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#332B27] hover:bg-[#1A1412] disabled:opacity-60 text-white rounded-[8px] text-xs uppercase tracking-wider font-semibold shadow-sm flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A46D]" />
                  <span>
                    {isSendingTabResetEmail
                      ? "Sending Reset Link..."
                      : "Send Password Reset Email"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }
