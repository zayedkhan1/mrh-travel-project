import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { DomesticTourismAdmin } from "@/components/admin/DomesticTourismAdmin";

export const metadata: Metadata = {
  title: "Admin — Domestic Tourism Management",
  description:
    "Frontend admin workspace for managing Bangladesh destinations, domestic tour packages, booking inquiries, and analytics.",
};

export default function DomesticTourismAdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Operations Workspace"
        title="Domestic Tourism Management"
        description="Manage Bangladesh destinations, tour packages, booking inquiries, status workflows, WhatsApp outreach, and CSV exports."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Bangladesh Tours", href: "/bangladesh-tours" },
          { label: "Admin Dashboard" },
        ]}
      />
      <section className="bg-surface pb-16">
        <DomesticTourismAdmin />
      </section>
    </>
  );
}
