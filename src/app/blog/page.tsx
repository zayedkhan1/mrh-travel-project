import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { imageConfig } from "@/config/images";
import { blogCategories, blogPostsData } from "@/data/blog";

export const metadata: Metadata = {
  title: "Travel & Visa Blog",
  description:
    "Read travel tips, visa updates, study abroad checklists, and Hajj & Umrah preparation guides from MRH Global Travel.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & Travel Guides"
        title="MRH Global Travel Blog"
        description="Practical articles covering visa preparation, international study checklists, Hajj & Umrah readiness, and smart flight planning."
        image={imageConfig.hero.blog}
        imageAlt="International travel landscape"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogExplorer posts={blogPostsData} categories={blogCategories} />
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
