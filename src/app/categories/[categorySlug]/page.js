import dynamic from "next/dynamic";

const LaptopCategory = dynamic(
  () => import("@/components/templates/categories/LaptopCategory")
);

import CategoryPage from "@/app/products/[categorySlug]/page";

export default function Page({ params, searchParams }) {
  const { categorySlug } = params;

  if (categorySlug === "laptops") {
    return <LaptopCategory />;
  }

  return <CategoryPage params={params} searchParams={searchParams} />;
}
