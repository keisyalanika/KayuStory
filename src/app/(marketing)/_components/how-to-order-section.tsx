const steps = [
  {
    num: "01",
    title: "Pilih Varian Box",
    description:
      "Pilih Spinning Box Premium (Kayu Pinus Solid) atau Spinning Box Lite (3 varian warna estetik).",
  },
  {
    num: "02",
    title: "Unggah 16 Foto & Teks",
    description:
      "Ketik teks ukiran kustom (khusus Premium) dan unggah hingga 16 foto kenangan langsung di website.",
  },
  {
    num: "03",
    title: "Review Draft Desain",
    description:
      "Tim kami menyusun layout mockup ukiran kayu. Anda dapat menyetujui langsung atau meminta revisi.",
  },
  {
    num: "04",
    title: "Produksi & Kirim Aman",
    description:
      "Kotak dirakit presisi, dites lampu LED-nya, dikemas bubble wrap tebal, dan dikirim via ekspedisi.",
  },
];

export function HowToOrderSection() {
  return (
    <section
      id="cara-pesan"
      className="space-y-8 border-t border-border bg-secondary/30 py-12 md:py-16"
    >
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Alur Pemesanan
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          4 Langkah Mudah Memesan Kado
        </h2>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Pesan langsung secara online, kustomisasi foto &amp; ucapan, dan pantau
          pengiriman secara transparan.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <div
            key={step.num}
            className="relative space-y-2.5 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft"
          >
            <span className="font-display text-3xl font-bold text-primary/25">
              {step.num}
            </span>
            <h3 className="font-display text-base font-bold text-foreground">
              {step.title}
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
