/**
 * Single accessor module for all catalogue data.
 * UI code should only import from here — never reach into the individual
 * data files directly — so a real CMS/API can replace the implementations
 * below without any component changes.
 */
import { categories, type Category } from "./categories";
import { occasions, budgetBands, type Occasion, type BudgetBand } from "./occasions";
import {
  products,
  getProductsByOccasion,
  getProductsByCategory,
  getBestsellers,
  type Product,
} from "./products";

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryItemCount(slug: string): number {
  return getProductsByCategory(slug).length;
}

export function getOccasions(): Occasion[] {
  return occasions;
}

export function getBudgetBands() {
  return budgetBands;
}

export function getAllProducts(): Product[] {
  return products;
}

export { getProductsByOccasion, getProductsByCategory, getBestsellers };
export type { Category, Occasion, BudgetBand, Product };
