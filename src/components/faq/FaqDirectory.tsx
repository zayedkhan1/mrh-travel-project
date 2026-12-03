"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import type { FaqCategory, FaqItem } from "@/types";
import { cn } from "@/lib/utils";

interface FaqDirectoryProps {
  faqs: FaqItem[];
  categories: FaqCategory[];
}

export function FaqDirectory({ faqs, categories }: FaqDirectoryProps) {
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");

  const filteredFaqs = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [faqs, query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Search + Category Pills */}
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g., Umrah, scholarship, air ticket, documents)..."
            aria-label="Search FAQs"
            className="pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear FAQ search"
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
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                selectedCategory === cat
                  ? "bg-navy text-white"
                  : "bg-surface text-slate-700 hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized Accordions */}
      {filteredFaqs.length > 0 ? (
        selectedCategory === "All" && !query.trim() ? (
          <div className="space-y-10">
            {categories.map((cat) => {
              const items = filteredFaqs.filter((f) => f.category === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat} className="space-y-4">
                  <h2 className="text-xl font-bold text-navy border-l-4 border-gold pl-3">
                    {cat}
                  </h2>
                  <FaqAccordion items={items} />
                </div>
              );
            })}
          </div>
        ) : (
          <FaqAccordion items={filteredFaqs} />
        )
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-navy">
            No matching questions found.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try another keyword or reach out directly via our Contact page.
          </p>
        </div>
      )}
    </div>
  );
}
