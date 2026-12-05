import { permanentRedirect } from "next/navigation";

export default function ProductionRedirectPage() {
  permanentRedirect("/admin/produksi");
}
