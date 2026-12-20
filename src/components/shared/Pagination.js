"use client";

import { FiChevronRight, FiChevronLeft } from "react-icons/fi";
import styles from "./pagination.module.css";

function getPageItems(totalPages, currentPage) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([
    1,
    totalPages,
    currentPage,
    currentPage - 1,
    currentPage + 1,
  ]);
  if (currentPage <= 3) [2, 3, 4].forEach((page) => pages.add(page));
  if (currentPage >= totalPages - 2) {
    [totalPages - 3, totalPages - 2, totalPages - 1].forEach((page) =>
      pages.add(page),
    );
  }

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);
  const result = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1)
      result.push(`ellipsis-${page}`);
    result.push(page);
  });
  return result;
}

export default function Pagination({
  totalItems,
  pageSize,
  currentPage,
  onPageChange,
  className = "",
  compact = false,
}) {
  const itemCount = Array.isArray(totalItems)
    ? totalItems.length
    : Number(totalItems) || 0;
  const size = Number(pageSize) || 0;
  const totalPages = size > 0 ? Math.ceil(itemCount / size) : 0;

  if (totalPages <= 1) return null;

  const page = Math.min(Math.max(Number(currentPage) || 1, 1), totalPages);
  const items = getPageItems(totalPages, page);
  const rootClass = [
    styles.pagination,
    compact ? styles.compact : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const changePage = (nextPage) => {
    if (nextPage >= 1 && nextPage <= totalPages && nextPage !== page) {
      onPageChange(nextPage);
    }
  };

  return (
    <nav className={rootClass} aria-label="صفحه‌بندی">
      <button
        type="button"
        className={`${styles.control} ${styles.previous}`}
        onClick={() => changePage(page - 1)}
        disabled={page === 1}
        aria-label="رفتن به صفحه قبلی"
      >
        <FiChevronRight aria-hidden="true" />
        <span>قبلی</span>
      </button>

      <div className={styles.pages}>
        {items.map((item) =>
          typeof item === "string" ? (
            <span className={styles.ellipsis} key={item} aria-hidden="true">
              …
            </span>
          ) : (
            <button
              type="button"
              key={item}
              className={`${styles.pageButton} ${page === item ? styles.active : ""}`}
              onClick={() => changePage(item)}
              aria-label={`صفحه ${item}`}
              aria-current={page === item ? "page" : undefined}
            >
              {item.toLocaleString("fa-IR")}
            </button>
          ),
        )}
      </div>

      <button
        type="button"
        className={`${styles.control} ${styles.next}`}
        onClick={() => changePage(page + 1)}
        disabled={page === totalPages}
        aria-label="رفتن به صفحه بعدی"
      >
        <span>بعدی</span>
        <FiChevronLeft aria-hidden="true" />
      </button>
    </nav>
  );
}
