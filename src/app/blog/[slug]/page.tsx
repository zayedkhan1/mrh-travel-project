import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { blogPostsData, getBlogPostBySlug } from "@/data/blog";

export async function generateStaticParams() {
  return blogPostsData.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPostsData
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => (a.category === post.category ? -1 : b.category === post.category ? 1 : 0))
    .slice(0, 3);

  return (
    <>
      <article className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Articles
            </Link>
          </div>

          <div className="space-y-4">
            <Badge variant="gold">{post.category}</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-5 border-y border-slate-200 py-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                <User className="h-4 w-4 text-royal" />
                {post.author} ({post.authorRole})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gold" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-royal" />
                {post.readTime}
              </span>
            </div>
          </div>

          <div className="relative my-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 shadow-md">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-700">
            {post.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-surface p-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-navy">
                Need Personalized Guidance on This Topic?
              </p>
              <p className="text-xs text-slate-600">
                Book a consultation with MRH Global Travel to review your
                specific travel or visa questions.
              </p>
            </div>
            <Button asChild variant="gold" size="sm" className="shrink-0">
              <Link href="/apply">
                Book Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-slate-200 bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy">Related Articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedPosts.map((related) => (
              <Card key={related.slug} className="flex flex-col overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image
                    src={related.coverImage}
                    alt={related.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col justify-between p-5 space-y-3">
                  <div>
                    <Badge variant="royal" className="mb-2 text-[11px]">
                      {related.category}
                    </Badge>
                    <h3 className="font-bold text-navy hover:text-royal">
                      <Link href={`/blog/${related.slug}`}>
                        {related.title}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    href={`/blog/${related.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:underline"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
