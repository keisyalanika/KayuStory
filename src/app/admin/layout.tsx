import { AdminShell } from "@/app/admin/_components/admin-shell";
import { requireAdmin } from "@/server/auth/session";

export const metadata = {
  title: {
    default: "Panel Admin",
    template: "%s · Admin Kayu Story",
  },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await requireAdmin();

  return <AdminShell user={user}>{children}</AdminShell>;
}
