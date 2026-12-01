export function HowToOrderSection() {
  return (
    <section
      id="cara-pesan"
      className="border-t border-border bg-secondary/30 py-12 md:py-16 space-y-8"
    >
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Alur Pemesanan
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          4 Langkah Mudah Memesan Kado
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Pesan langsung secara online, kustomisasi foto & ucapan, dan pantau pengiriman secara
          transparan.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            num: "01",
            title: "Pilih Varian Box",
            desc: "Pilih Spinning Box Premium (Kayu Pinus Solid) atau Spinning Box Lite (3 varian warna estetik).",
          },
          {
            num: "02",
            title: "Unggah 16 Foto & Teks",
            desc: "Ketik teks ukiran kustom (khusus Premium) dan unggah 16 foto kenangan langsung di website.",
          },
          {
            num: "03",
            title: "Review Draft Desain",
            desc: "Tim kami menyusun layout mockup ukiran kayu. Anda dapat menyetujui langsung atau meminta revisi.",
          },
          {
            num: "04",
            title: "Produksi & Kirim Aman",
            desc: "Kotak dirakit presisi, dites lampu LED-nya, dikemas bubble wrap tebal, dan dikirim via ekspedisi.",
          },
        ].map((step) => (
          <div
            key={step.num}
            className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-2.5 relative overflow-hidden"
          >
            <span className="font-display text-3xl font-bold text-primary/25">{step.num}</span>
            <h3 className="font-display text-base font-bold text-foreground">{step.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
