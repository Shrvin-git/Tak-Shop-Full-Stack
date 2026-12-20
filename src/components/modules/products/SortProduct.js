"use client";

import { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./sortProduct.module.css";

const SORT_OPTIONS = [
  { label: "مرتبط", value: "relevant" },
  { label: "پرفروش‌ترین", value: "bestselling" },
  { label: "پربازدیدترین", value: "most-viewed" },
  { label: "جدیدترین", value: "newest" },
  { label: "گران‌ترین", value: "expensive" },
  { label: "ارزان‌ترین", value: "cheapest" },
  { label: "منتخب", value: "selected" },
  { label: "امتیاز کاربران", value: "top-rated" },
];

function SortProduct() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentSort = searchParams.get("sort") || "relevant";

  const handleSortChange = (value) => {
    if (value === currentSort) return;
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === "relevant") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }

    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className={`${styles["all-products-sort"]} ${isPending ? styles["pending"] : ""}`}>
      <h3>مرتب‌سازی:</h3>

      <div className={styles["sort-items"]}>
        {SORT_OPTIONS.map((item) => {
          const isActive = currentSort === item.value;
          return (
            <button
              key={item.value}
              type="button"
              className={`${styles["sort-btn"]} ${isActive ? styles["active"] : ""}`}
              onClick={() => handleSortChange(item.value)}
              disabled={isPending}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SortProduct;
