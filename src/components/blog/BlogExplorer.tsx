"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Search, User, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { BlogCategory, BlogPost } from "@/types";
import { cn } from "@/lib/utils";

interface BlogExplorerProps {
  posts: BlogPost[];
  categories: BlogCategory[];
}

const POSTS_PER_PAGE = 4;

export function BlogExplorer({ posts, categories }: BlogExplorerProps) {
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<string>("All");
  const [page, setPage] = React.useState(1);

  const featuredPost = posts.find((p) => p.featured) || posts[0];

  const filteredPosts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, query, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const showFeaturedBanner =
    activeCategory === "All" &&
    query.trim() === "" &&
    currentPage === 1 &&
    featuredPost;

  return (
    <div className="space-y-12">
      {/* Featured Article */}
      {showFeaturedBanner && (
        <Card className="overflow-hidden border-slate-200 shadow-md">
          <div className="grid lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-6">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <CardContent className="flex flex-col justify-center p-7 sm:p-10 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">Featured Article</Badge>
                <Badge variant="royal">{featuredPost.category}</Badge>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="hover:text-royal transition-colors"
                >
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {featuredPost.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-royal" />
                  {featuredPost.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gold" />
                  {featuredPost.publishedAt}
                </span>
                <span>{featuredPost.readTime}</span>
              </div>
              <div className="pt-2">
                <Button asChild variant="default">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    Read Full Article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </div>
        </Card>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search articles, visa tips, study guides..."
            aria-label="Search blog articles"
            className="pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setPage(1);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                activeCategory === cat
                  ? "bg-navy text-white"
                  : "bg-surface text-slate-700 hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Cards */}
      {paginatedPosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {paginatedPosts.map((post) => (
            <Card
              key={post.slug}
              className="group flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56 w-full overflow-hidden bg-navy">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4">
                  <Badge variant="gold" className="bg-white/95 text-navy">
                    {post.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span>{post.publishedAt}</span>
                    <span>&bull;</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-navy group-hover:text-royal transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    By {post.author}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:underline"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-navy">
            No articles match your current filter.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or selecting &ldquo;All&rdquo; categories.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <Button
                key={pageNum}
                type="button"
                size="sm"
                variant={currentPage === pageNum ? "default" : "outline"}
                onClick={() => setPage(pageNum)}
              >
                {pageNum}
              </Button>
            );
          })}
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
