import { Check, Clock, Heart, Zap, ZoomIn, Instagram, AlertCircle } from "lucide-react";
import { rupiah } from "@/shared/ksg";
import type { TokoReadyState } from "../useTokoState";

export function StepProducts({ toko }: { toko: TokoReadyState }) {
  const {
    config,
    productList,
    selectedProduct,
    setSelectedProduct,
    selectedColor,
    setSelectedColor,
    selectedMoment,
    setSelectedMoment,
    productionSpeed,
    setProductionSpeed,
    grafirOption,
    setGrafirOption,
    setShowLineupModal,
    isPremium,
  } = toko;

  return (
    <div className="space-y-6">
      {/* Promo Expiry Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-500/10 border border-amber-500/25 px-4 py-3 text-xs text-amber-950 dark:text-amber-200">
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 items-center justify-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold">
            <Clock className="size-4" />
          </span>
          <div>
            <span className="font-bold">Periode Promo Spesial:</span>{" "}
            <span>
              Harga promo berlaku hingga <b>{config.promoExpiry}</b>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-200">
            Diskon Langsung Rp30.000
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
            Langkah 1 dari 4: Konfigurasi Produk
          </div>
          <h2 className="font-display text-2xl font-bold">1. Pilih Jenis Spinning Box</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Tersedia 2 varian: Spinning Box Premium (Kayu Solid) dan Spinning Box Lite (3 Pilihan
            Warna).
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <a
            href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold hover:bg-muted text-foreground transition"
          >
            <Instagram className="size-3.5 text-pink-500" />
            <span>Video Reel Produk ↗</span>
          </a>

          <button
            type="button"
            onClick={() => setShowLineupModal(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold hover:bg-muted"
          >
            <ZoomIn className="size-3.5 text-primary" />
            <span>Lihat 4 Warna</span>
          </button>
        </div>
      </div>

      {/* Products Grid - Exact 2 Catalog Products */}
      <div className="grid gap-6 sm:grid-cols-2">
        {productList.map((p) => {
          const isSelected = selectedProduct.id === p.id;

          return (
            <div
              key={p.id}
              onClick={() => {
                setSelectedProduct(p);
              }}
              className={`cursor-pointer overflow-hidden rounded-3xl border-2 p-5 transition flex flex-col justify-between ${
                isSelected
                  ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20"
                  : "border-border hover:border-primary/40 bg-card"
              }`}
            >
              <div>
                {/* Product Photo - Crisp Authentic High-Res Without Blurry Zoom */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-100 mb-4 border border-border/40">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-full w-full object-cover object-center transition duration-500 hover:scale-102"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-card/95 backdrop-blur-sm px-3 py-1 text-xs font-bold shadow-xs border border-border/40">
                    <span className="size-1.5 rounded-full bg-primary" />
                    <span>{p.tag}</span>
                  </div>
                  {p.id === 2 && isSelected && (
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-card/95 backdrop-blur-md px-3 py-1.5 text-xs border border-border/60 shadow-xs">
                      <span className="text-[11px] font-semibold text-muted-foreground">
                        Warna Terpilih:
                      </span>
                      <span className="font-bold text-foreground flex items-center gap-1.5">
                        <span
                          className="size-3 rounded-full border border-black/20"
                          style={{
                            backgroundColor:
                              p.colors?.find((c) => c.id === selectedColor)?.hex || "#7A593B",
                          }}
                        />
                        <span>{selectedColor}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Title & Price */}
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold">{p.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold text-primary">
                      {rupiah(p.price)}
                    </span>
                    <span className="text-xs text-destructive line-through">
                      {rupiah(p.normalPrice)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground pt-1">{p.desc}</p>
                </div>

                {/* Modern Color Swatches for Lite (No Tacky Emojis) */}
                {p.colors && (
                  <div className="mt-4 pt-3.5 border-t border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-muted-foreground">
                        Pilihan Warna Box
                      </span>
                      <span className="text-xs font-semibold text-foreground">{selectedColor}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {p.colors.map((c) => {
                        const colorId = typeof c === "string" ? c : c.id;
                        const colorName = typeof c === "string" ? c : c.name || c.id;
                        const colorHex =
                          c.hex ||
                          (colorId.includes("Frosty")
                            ? "#EFECE6"
                            : colorId.includes("Walnut")
                              ? "#2B211B"
                              : "#7A593B");
                        const colorTone =
                          c.tone ||
                          (colorId.includes("Frosty")
                            ? "Putih Minimalis"
                            : colorId.includes("Walnut")
                              ? "Espresso Mewah"
                              : "Cokelat Natural");
                        const isCurrentActive = selectedColor === colorId;

                        return (
                          <button
                            key={colorId}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProduct(p);
                              setSelectedColor(colorId);
                            }}
                            className={`group flex flex-col items-center gap-1.5 rounded-2xl p-2.5 transition border text-left cursor-pointer ${
                              isCurrentActive && isSelected
                                ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary"
                                : "border-border/80 bg-background/60 hover:bg-muted/70 hover:border-foreground/20"
                            }`}
                          >
                            <div className="relative flex items-center justify-center">
                              <span
                                className="size-6 rounded-full border border-black/15 shadow-inner transition group-hover:scale-105"
                                style={{ backgroundColor: colorHex }}
                              />
                              {isCurrentActive && isSelected && (
                                <Check
                                  className={`absolute size-3 stroke-[3] ${
                                    colorHex === "#EFECE6" || colorHex === "#FFFFFF"
                                      ? "text-stone-900"
                                      : "text-white"
                                  }`}
                                />
                              )}
                            </div>
                            <div className="text-center w-full">
                              <span className="block text-[11px] font-bold leading-tight text-foreground truncate">
                                {colorName}
                              </span>
                              <span className="block text-[10px] text-muted-foreground truncate">
                                {colorTone}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bullet Features */}
                <div className="mt-4 pt-3 border-t border-border space-y-1.5 text-xs text-muted-foreground">
                  {p.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <Check className="size-3.5 text-accent shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-border">
                <span
                  className={`block w-full text-center rounded-xl py-2 text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? "bg-wood text-primary-foreground shadow-xs"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="size-3.5" />
                      <span>Model Dipilih</span>
                    </>
                  ) : (
                    <span>Pilih Model Ini</span>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. PILIH WAKTU PENGERJAAN */}
      <div className="pt-4 border-t border-border space-y-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Clock className="size-3.5 text-primary" />
            <span>2. Pilih Waktu Pengerjaan</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Tentukan estimasi durasi proses pengerjaan kado box kayu di workshop
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {config.productionSpeeds.map((option) => {
            const isExpress = option.id === "express";
            return (
              <div
                key={option.id}
                onClick={() => setProductionSpeed(option.id)}
                className={`cursor-pointer rounded-2xl border-2 p-4 transition flex items-start justify-between ${
                  productionSpeed === option.id
                    ? "border-primary bg-primary/5 ring-1 ring-primary/30 shadow-xs"
                    : "border-border hover:border-primary/40 bg-card"
                }`}
              >
                <div className="space-y-1">
                  <div
                    className={`font-bold text-xs flex items-center gap-1.5 ${
                      isExpress ? "text-primary" : ""
                    }`}
                  >
                    {isExpress && <Zap className="size-3.5 fill-primary" />}
                    <span>{option.label}</span>
                    {productionSpeed === option.id && <Check className="size-3.5 text-primary" />}
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {isExpress
                      ? "Prioritas antrean workshop kilat untuk pesanan mendesak / mepet hari H"
                      : "Pengerjaan standar teliti, cocok untuk kado yang dipersiapkan jauh hari"}
                  </p>
                </div>
                <span
                  className={
                    isExpress
                      ? "rounded-md bg-secondary px-2 py-1 text-xs font-bold text-primary shrink-0 ml-3"
                      : "text-xs font-bold text-foreground shrink-0 ml-3"
                  }
                >
                  {option.cost === 0 ? "Gratis (+Rp0)" : rupiah(option.cost)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. GRAFIR/UKIR TULISAN DI SPINNING BOX (KHUSUS PREMIUM) */}
      <div className="pt-4 border-t border-border space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" />
              <span>3. Grafir/Ukir Tulisan di Spinning Box (Khusus Premium)</span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Ukir nama, tanggal spesial, atau ucapan di atas tutup box kayu solid
            </p>
          </div>
          {isPremium && (
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary">
              100% Kayu Pinus Solid
            </span>
          )}
        </div>

        {isPremium ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {config.grafirOptions.map((option) => {
              const isGrafir = option.id !== "tanpa";
              return (
                <div
                  key={option.id}
                  onClick={() => setGrafirOption(option.id)}
                  className={`cursor-pointer rounded-2xl border-2 p-4 transition flex items-start justify-between ${
                    grafirOption === option.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary/30 shadow-xs"
                      : "border-border hover:border-primary/40 bg-card"
                  }`}
                >
                  <div className="space-y-1">
                    <div
                      className={`font-bold text-xs flex items-center gap-1.5 ${
                        isGrafir && grafirOption === option.id ? "text-primary" : "text-foreground"
                      }`}
                    >
                      <span>{option.label}</span>
                      {grafirOption === option.id && <Check className="size-3.5 text-primary" />}
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      {isGrafir
                        ? "Ukir laser kustom teks di tutup box (dapat review draft desain sebelum dipotong)"
                        : "Permukaan tutup kayu tampil alami & bersih minimalis tanpa ukiran teks"}
                    </p>
                  </div>
                  <span
                    className={
                      option.cost > 0
                        ? "rounded-md bg-secondary px-2 py-1 text-xs font-bold text-primary shrink-0 ml-3"
                        : "text-xs font-bold text-foreground shrink-0 ml-3"
                    }
                  >
                    {option.cost === 0 ? "+Rp0" : rupiah(option.cost)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-4 text-xs text-muted-foreground flex items-center gap-3">
            <AlertCircle className="size-4 text-muted-foreground shrink-0" />
            <div>
              <b>Catatan Grafir:</b> Ukir laser tulisan hanya tersedia khusus untuk{" "}
              <b>Spinning Box Premium</b> (100% Kayu Pinus Solid). Spinning Box Lite hadir dengan 3
              corak warna permukaan kayu estetik polos minimalis.
            </div>
          </div>
        )}
      </div>

      {/* 4. PILIHAN MOMEN KADO */}
      <div className="pt-4 border-t border-border">
        <div className="text-xs font-bold uppercase text-muted-foreground mb-2 flex items-center gap-1.5">
          <Heart className="size-3.5 text-primary" />
          <span>4. Pilihan Momen Kado:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {config.moments.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setSelectedMoment(m)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedMoment === m
                  ? "bg-wood text-primary-foreground shadow-xs"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
