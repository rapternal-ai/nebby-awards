import type { FaqCategory } from "./content";

export function filterFaqCategories(categories: FaqCategory[], query: string): FaqCategory[] {
  const term = query.trim().toLowerCase();

  return categories
    .map((category) => ({
      ...category,
      entries: category.entries.filter(
        ({ question, answer }) =>
          question.toLowerCase().includes(term) || answer.toLowerCase().includes(term),
      ),
    }))
    .filter((category) => category.entries.length > 0);
}