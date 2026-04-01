export interface Source {
  title: string;
  url: string;
  favicon?: string;
}

export type CategoryKey =
  | "company_info"
  | "adverse_news"
  | "products_services"
  | "litigation_history"
  | "legal_precedent"
  | "leadership_linkedin";

export type CategoryStatus = "pending" | "in_progress" | "completed" | "error";

export interface CategoryState {
  status: CategoryStatus;
  data: Record<string, any> | null;
  sources: Source[];
  progressMessage: string;
}

export type CategoriesState = Record<CategoryKey, CategoryState>;

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  company_info: "Entity Profile",
  adverse_news: "Adverse News & Legal Actions",
  products_services: "Business Operations",
  litigation_history: "Litigation History",
  legal_precedent: "Case Law & Precedent",
  leadership_linkedin: "Leadership Team",
};

export const CATEGORY_ORDER: CategoryKey[] = [
  "company_info",
  "adverse_news",
  "products_services",
  "litigation_history",
  "legal_precedent",
];

export function initialCategoriesState(): CategoriesState {
  const blank = { status: "pending" as const, data: null, sources: [] as Source[], progressMessage: "" };
  const state: Partial<CategoriesState> = {};
  for (const key of CATEGORY_ORDER) {
    state[key] = { ...blank };
  }
  state.leadership_linkedin = { ...blank };
  return state as CategoriesState;
}
