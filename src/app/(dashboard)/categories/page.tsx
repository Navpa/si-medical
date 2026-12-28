import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { CategoryList } from "@/features/categories/category-list";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Categories" description="Organise medicines into therapeutic categories." />
      <CategoryList />
    </div>
  );
}
