import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import {
  clearAuthSession,
  fetchConfig,
  fetchOrders,
  fetchProducts,
  fetchReviews,
  fetchSession,
  persistOrders,
  placeOrder,
  submitReview,
  ApiError,
} from "@/api/ksg-client";
import type {
  KSGConfig,
  KSGCourier,
  KSGOrder,
  KSGProduct,
  KSGReview,
  KSGShippingDetails,
  UserSession,
} from "@/shared/ksg";

export type TokoTab = "pesan" | "ulasan" | "pesanan-saya";
export type OrderSortBy = "terbaru" | "terlama" | "progress" | "harga-tinggi" | "harga-rendah";

export function useTokoState() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [activeTab, setActiveTab] = useState<TokoTab>("pesan");
  const [orders, setOrders] = useState<KSGOrder[]>([]);
  const [reviews, setReviews] = useState<KSGReview[]>([]);
  const [activeOrderId, setActiveOrderId] = useState<string>("");

  // Ordering Wizard States
  const [wizardStep, setWizardStep] = useState(0);
  const [config, setConfig] = useState<KSGConfig | null>(null);
  const [productList, setProductList] = useState<KSGProduct[]>([]);
  const [productLoadError, setProductLoadError] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<KSGProduct | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>("Brown Oak");
  const [selectedMoment, setSelectedMoment] = useState<string>("");
  const [customText, setCustomText] = useState("us ♡ thank you, 2025");

  // Waktu Pengerjaan: Normal 5-8 hari (+Rp0) / Express 3-4 hari (+Rp100.000)
  const [productionSpeed, setProductionSpeed] = useState<string>("normal");

  // Grafir/Ukir Tulisan di Box (Khusus Premium): opsional, centang = +Rp50.000
  const [grafirOption, setGrafirOption] = useState<string>("tanpa");

  // 16 Photos Upload State
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [activePreviewIndex, setActivePreviewIndex] = useState<number>(0);
  const [includeCard, setIncludeCard] = useState(true);
  const [cardMsg, setCardMsg] = useState("Selamat hari jadi kita yang ke-3 tahun sayang ❤️");

  // Specific Indonesian Shipping Info (Biar Kurir Ga Bingung)
  const [shippingDetails, setShippingDetails] = useState<KSGShippingDetails>({
    name: "",
    phone: "",
    street: "",
    benchmark: "",
    province: "",
    city: "",
    district: "",
    subdistrict: "",
    postalCode: "",
    courierNote: "",
  });
  const [selectedCourier, setSelectedCourier] = useState<KSGCourier | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [showLineupModal, setShowLineupModal] = useState(false);

  // Sorting, Filtering & Search for "Pesanan Saya"
  const [orderSortBy, setOrderSortBy] = useState<OrderSortBy>("terbaru");
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>("Semua");
  const [orderSearch, setOrderSearch] = useState<string>("");
  const [expandedLogs, setExpandedLogs] = useState<Record<string, boolean>>({});

  // Interactive Modals for Orders
  const [proofOrder, setProofOrder] = useState<KSGOrder | null>(null);
  const [payOrder, setPayOrder] = useState<KSGOrder | null>(null);
  const [zoomPhotoUrl, setZoomPhotoUrl] = useState<string | null>(null);

  // Design Proof Review State
  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [revisionNote, setRevisionNote] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Review Form Modal State
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewOrderId, setReviewOrderId] = useState<string>("");
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>("");
  const [reviewProduct, setReviewProduct] = useState<string>("");
  const [reviewFilter, setReviewFilter] = useState<string>("Semua");

  useEffect(() => {
    let active = true;
    Promise.all([fetchSession(), fetchOrders(), fetchReviews(), fetchProducts(), fetchConfig()])
      .then(([user, orderList, reviewList, productData, configData]) => {
        if (!active) return;
        setCurrentUser(user);
        setOrders(orderList);
        setReviews(reviewList);
        setProductList(productData);
        setConfig(configData);
        setSelectedProduct((current) => current ?? productData[0] ?? null);
        setSelectedMoment((current) => current || (configData.moments[0] ?? ""));
        setSelectedCourier((current) => current ?? configData.couriers[0] ?? null);
        setUploadedPhotos((current) => (current.length > 0 ? current : configData.defaultPhotos));
        setActiveOrderId((current) => current || configData.defaultOrderId);
        setShippingDetails((current) => (current.name ? current : configData.defaultShipping));
        setPaymentMethod((current) => current || (configData.paymentMethods[0] ?? ""));
        setReviewProduct((current) => current || (productData[0]?.name ?? ""));
      })
      .catch((error) => {
        console.error("Gagal memuat data toko", error);
        if (active) setProductLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleLogout = async () => {
    await clearAuthSession();
    navigate({ to: "/login" });
  };

  const activeOrder = orders.find((o) => o.id === activeOrderId) || orders[0];

  const ready = Boolean(selectedProduct && config && selectedCourier);
  const isPremium = selectedProduct?.id === 1;
  const speedOption =
    config?.productionSpeeds.find((option) => option.id === productionSpeed) ??
    config?.productionSpeeds[0];
  const selectedGrafirOption =
    config?.grafirOptions.find((option) => option.id === grafirOption) ?? config?.grafirOptions[0];
  const noGrafirOption = config?.grafirOptions.find((option) => option.id === "tanpa");
  const speedCost = speedOption?.cost ?? 0;
  const grafirCost = isPremium ? (selectedGrafirOption?.cost ?? 0) : 0;
  const cardPrice = includeCard ? (config?.cardPrice ?? 0) : 0;
  const ongkir = selectedCourier?.price ?? 0;
  const subtotal = selectedProduct?.price ?? 0;
  const grandTotal = subtotal + speedCost + grafirCost + ongkir + cardPrice;

  // Handle Multi-Photo Upload (16 Photos)
  const handleMultiplePhotosSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const readers = files.slice(0, 16).map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });
    Promise.all(readers).then((newImgs) => {
      setUploadedPhotos((prev) => {
        const next = [...prev];
        newImgs.forEach((img, idx) => {
          if (idx < 16) next[idx] = img;
        });
        return next;
      });
      setActivePreviewIndex(0);
      showToast(`✓ Berhasil memuat ${newImgs.length} foto kenangan!`);
    });
  };

  // Handle Single Photo Slot Change
  const handleSinglePhotoSelect = (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const next = [...uploadedPhotos];
        next[idx] = reader.result as string;
        setUploadedPhotos(next);
        setActivePreviewIndex(idx);
        showToast(`✓ Foto #${idx + 1} berhasil diperbarui!`);
      };
      reader.readAsDataURL(file);
    }
  };

  // Create Order in Store
  const handleSubmitOrder = async () => {
    if (!selectedProduct || !selectedCourier || !config) return;

    setFieldErrors({});
    const fullAddress = `${shippingDetails.street}, Kel. ${shippingDetails.subdistrict}, Kec. ${shippingDetails.district}, ${shippingDetails.city}, ${shippingDetails.province} ${shippingDetails.postalCode} (Patokan: ${shippingDetails.benchmark})`;

    try {
      const created = await placeOrder({
        name: shippingDetails.name,
        phone: shippingDetails.phone,
        address: fullAddress,
        street: shippingDetails.street,
        benchmark: shippingDetails.benchmark,
        province: shippingDetails.province,
        city: shippingDetails.city,
        district: shippingDetails.district,
        subdistrict: shippingDetails.subdistrict,
        postalCode: shippingDetails.postalCode,
        courierNote: shippingDetails.courierNote,
        product: selectedProduct.name,
        variantColor: selectedProduct.name.includes("Lite") ? selectedColor : "Pine Wood",
        moment: selectedMoment,
        customText:
          isPremium && grafirOption !== noGrafirOption?.id
            ? customText
            : (noGrafirOption?.label ?? ""),
        productionSpeed: speedOption?.label ?? "",
        productionSpeedCost: speedCost,
        grafirOption: isPremium
          ? (selectedGrafirOption?.label ?? "")
          : (noGrafirOption?.label ?? ""),
        grafirCost: grafirCost,
        card: includeCard,
        cardMsg: includeCard ? cardMsg : undefined,
        price: selectedProduct.price,
        ongkir: selectedCourier.price,
        courier: selectedCourier.name,
        photoUrl: uploadedPhotos[0] ?? config.defaultPhotos[0] ?? "",
        photos: uploadedPhotos,
        paymentMethod,
      });
      setOrders((prev) => [created, ...prev.filter((o) => o.id !== created.id)]);
      setActiveOrderId(created.id);
      setWizardStep(3); // Go to payment
      showToast(`Pesanan #${created.id} berhasil dibuat!`);
    } catch (error) {
      if (error instanceof ApiError) {
        setFieldErrors(error.errors);
        showToast("Periksa kembali data pengiriman & pesanan.");
        return;
      }
      throw error;
    }
  };

  // Confirm Payment (Callable for any order)
  const handleConfirmPayment = (targetId?: string) => {
    const idToPay = targetId || activeOrder?.id;
    if (!idToPay) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? "0" : ""}${now.getMinutes()}`;
    const nextOrders = orders.map((o) => {
      if (o.id === idToPay) {
        return {
          ...o,
          status: "Lunas" as const,
          logs: [
            ...o.logs,
            {
              time: `Hari ini ${timeStr}`,
              lane: "Pelanggan" as const,
              message: `Pembayaran ${o.paymentMethod || config?.paymentMethods[0] || "-"} terverifikasi lunas.`,
            },
            {
              time: `Hari ini ${timeStr}`,
              lane: "Sistem Website" as const,
              message: `Pesanan diteruskan ke Tim Desain Grafis untuk pembuatan draft mockup ukiran.`,
            },
          ],
        };
      }
      return o;
    });
    setOrders(nextOrders);
    persistOrders(nextOrders).catch((error) => console.error("Gagal menyimpan pesanan", error));
    setPayOrder(null);
    showToast(`✓ Pembayaran #${idToPay} berhasil diverifikasi!`);
  };

  // Approve Draft (Callable for any order)
  const handleApproveDraft = (targetId?: string) => {
    const idToApprove = targetId || activeOrder?.id;
    if (!idToApprove) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? "0" : ""}${now.getMinutes()}`;
    const nextOrders = orders.map((o) => {
      if (o.id === idToApprove) {
        return {
          ...o,
          status: "Desain Disetujui" as const,
          logs: [
            ...o.logs,
            {
              time: `Hari ini ${timeStr}`,
              lane: "Pelanggan" as const,
              message: "Pelanggan menyetujui draft desain ukiran kayu.",
            },
            {
              time: `Hari ini ${timeStr}`,
              lane: "Produksi & Packing" as const,
              message: "Masuk antrean workshop untuk pemotongan & ukir laser kayu pinus.",
            },
          ],
        };
      }
      return o;
    });
    setOrders(nextOrders);
    persistOrders(nextOrders).catch((error) => console.error("Gagal menyimpan pesanan", error));
    setProofOrder(null);
    showToast(`🎉 Desain #${idToApprove} disetujui! Kado mulai dikerjakan di workshop.`);
  };

  // Request Revision (Callable for any order)
  const handleSubmitRevision = (targetId?: string) => {
    const idToRevise = targetId || activeOrder?.id;
    if (!idToRevise || !revisionNote.trim()) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? "0" : ""}${now.getMinutes()}`;
    const nextOrders = orders.map((o) => {
      if (o.id === idToRevise) {
        return {
          ...o,
          status: "Revisi Diminta" as const,
          revisionNotes: [...(o.revisionNotes || []), revisionNote.trim()],
          logs: [
            ...o.logs,
            {
              time: `Hari ini ${timeStr}`,
              lane: "Pelanggan" as const,
              message: `Catatan revisi dikirim: "${revisionNote.trim()}"`,
            },
            {
              time: `Hari ini ${timeStr}`,
              lane: "Tim Grafis" as const,
              message: "Desainer sedang menyesuaikan draft sesuai instruksi pembeli.",
            },
          ],
        };
      }
      return o;
    });
    setOrders(nextOrders);
    persistOrders(nextOrders).catch((error) => console.error("Gagal menyimpan pesanan", error));
    setRevisionNote("");
    setShowRevisionModal(false);
    setProofOrder(null);
    showToast(`Catatan revisi #${idToRevise} berhasil dikirim ke tim desainer.`);
  };

  // Confirm Received (Callable for any order)
  const handleMarkReceived = (targetId?: string) => {
    const idToReceive = targetId || activeOrder?.id;
    if (!idToReceive) return;
    const now = new Date();
    const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? "0" : ""}${now.getMinutes()}`;
    const nextOrders = orders.map((o) => {
      if (o.id === idToReceive) {
        return {
          ...o,
          status: "Diterima" as const,
          logs: [
            ...o.logs,
            {
              time: `Hari ini ${timeStr}`,
              lane: "Pelanggan" as const,
              message: "Paket kado kayu telah sampai dan diterima dengan baik. Terima kasih!",
            },
          ],
        };
      }
      return o;
    });
    setOrders(nextOrders);
    persistOrders(nextOrders).catch((error) => console.error("Gagal menyimpan pesanan", error));
    showToast(`✓ Pesanan #${idToReceive} telah selesai diterima. Terima kasih!`);
  };

  // Toggle order log
  const toggleOrderLog = (id: string) => {
    setExpandedLogs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter & Sorting Logic for "Pesanan Saya"
  const filteredAndSortedOrders = orders
    .filter((o) => {
      if (orderFilterStatus === "Semua") return true;
      if (orderFilterStatus === "Menunggu Bayar") return o.status === "Menunggu Bayar";
      if (orderFilterStatus === "Review & Desain") {
        return (
          o.status === "Desain" || o.status === "Review Draft" || o.status === "Revisi Diminta"
        );
      }
      if (orderFilterStatus === "Produksi & Packing") {
        return o.status === "Desain Disetujui" || o.status === "Produksi" || o.status === "Packing";
      }
      if (orderFilterStatus === "Sedang Dikirim") return o.status === "Dikirim";
      if (orderFilterStatus === "Selesai") return o.status === "Diterima";
      return true;
    })
    .filter((o) => {
      if (!orderSearch.trim()) return true;
      const q = orderSearch.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.name.toLowerCase().includes(q) ||
        (o.resi && o.resi.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      if (orderSortBy === "terbaru") return b.id.localeCompare(a.id);
      if (orderSortBy === "terlama") return a.id.localeCompare(b.id);
      if (orderSortBy === "harga-tinggi") return b.total - a.total;
      if (orderSortBy === "harga-rendah") return a.total - b.total;
      if (orderSortBy === "progress") {
        const rank: Record<string, number> = {
          "Menunggu Bayar": 1,
          Lunas: 2,
          Desain: 3,
          "Review Draft": 4,
          "Revisi Diminta": 4.5,
          "Desain Disetujui": 5,
          Produksi: 6,
          Packing: 7,
          Dikirim: 8,
          Diterima: 9,
        };
        return (rank[b.status] || 0) - (rank[a.status] || 0);
      }
      return 0;
    });

  // Submit Review Form
  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    try {
      const result = await submitReview({
        orderId: reviewOrderId || activeOrder?.id,
        userName: currentUser?.name || "Keisya Lanika",
        productName: reviewProduct,
        rating: reviewRating,
        comment: reviewComment.trim(),
        photoUrl: reviewProduct.includes("Lite")
          ? "/spinning-box-dark-walnut.jpg"
          : "/spinning-box-pine-premium.jpg",
      });
      setReviews(result.reviews);
      setOrders(result.orders);
      setReviewComment("");
      setShowReviewModal(false);
      showToast("Terima kasih! Ulasan Anda berhasil diterbitkan.");
    } catch (error) {
      if (error instanceof ApiError) {
        setFieldErrors(error.errors);
        showToast(error.message);
        return;
      }
      throw error;
    }
  };

  return {
    ready,
    currentUser,
    activeTab,
    setActiveTab,
    orders,
    setOrders,
    reviews,
    setReviews,
    activeOrderId,
    setActiveOrderId,
    wizardStep,
    setWizardStep,
    config,
    productList,
    productLoadError,
    selectedProduct,
    setSelectedProduct,
    selectedColor,
    setSelectedColor,
    selectedMoment,
    setSelectedMoment,
    customText,
    setCustomText,
    productionSpeed,
    setProductionSpeed,
    grafirOption,
    setGrafirOption,
    uploadedPhotos,
    setUploadedPhotos,
    activePreviewIndex,
    setActivePreviewIndex,
    includeCard,
    setIncludeCard,
    cardMsg,
    setCardMsg,
    shippingDetails,
    setShippingDetails,
    selectedCourier,
    setSelectedCourier,
    paymentMethod,
    setPaymentMethod,
    showLineupModal,
    setShowLineupModal,
    orderSortBy,
    setOrderSortBy,
    orderFilterStatus,
    setOrderFilterStatus,
    orderSearch,
    setOrderSearch,
    expandedLogs,
    proofOrder,
    setProofOrder,
    payOrder,
    setPayOrder,
    zoomPhotoUrl,
    setZoomPhotoUrl,
    showRevisionModal,
    setShowRevisionModal,
    revisionNote,
    setRevisionNote,
    toastMsg,
    fieldErrors,
    setFieldErrors,
    showReviewModal,
    setShowReviewModal,
    reviewOrderId,
    setReviewOrderId,
    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,
    reviewProduct,
    setReviewProduct,
    reviewFilter,
    setReviewFilter,
    isPremium,
    speedCost,
    grafirCost,
    cardPrice,
    ongkir,
    subtotal,
    grandTotal,
    activeOrder,
    filteredAndSortedOrders,
    showToast,
    handleLogout,
    handleMultiplePhotosSelect,
    handleSinglePhotoSelect,
    handleSubmitOrder,
    handleConfirmPayment,
    handleApproveDraft,
    handleSubmitRevision,
    handleMarkReceived,
    toggleOrderLog,
    handleCreateReview,
  };
}

export type TokoState = ReturnType<typeof useTokoState>;

export type TokoReadyState = TokoState & {
  selectedProduct: KSGProduct;
  config: KSGConfig;
  selectedCourier: KSGCourier;
};
