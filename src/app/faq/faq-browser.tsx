"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { faqCategories } from "./content";
import { filterFaqCategories } from "./search";

export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const categories = filterFaqCategories(faqCategories, query);
  const count = categories.reduce((total, category) => total + category.entries.length, 0);

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-zinc-600">
          Explore questions about the Nebby Awards and your community.
        </p>
        <p className="mt-2 text-sm text-zinc-500">
          Answers are placeholders until approved.
        </p>
      </div>

      <div className="mt-8">
        <label htmlFor="faq-search" className="block text-sm font-medium text-zinc-700">
          Search questions and answers
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <Input
            ref={inputRef}
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search FAQs"
            autoComplete="off"
          />
          {query && (
            <Button type="button" variant="secondary" onClick={clearSearch}>
              Clear search
            </Button>
          )}
        </div>
        <p role="status" className="mt-3 text-sm text-zinc-500">
          {count} {count === 1 ? "question" : "questions"} found
        </p>
      </div>

      {count === 0 ? (
        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 text-center">
          <p className="font-semibold text-zinc-900">No questions found</p>
          <p className="mt-2 text-sm text-zinc-600">
            {query.trim() ? "Try a different search or clear your search to see all questions." : "There are no questions available yet."}
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {categories.map((category) => (
            <section key={category.title} aria-label={category.title}>
              <h2 className="mb-3 text-xl font-bold text-zinc-900">
                {category.title}
              </h2>
              <div className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
                {category.entries.map((entry) => (
                  <details key={entry.question} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-zinc-900 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-600 [&::-webkit-details-marker]:hidden">
                      {entry.question}
                      <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 text-emerald-600 transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-600">{entry.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}