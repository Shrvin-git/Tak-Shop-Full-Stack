
"use client";

import { useState } from "react";
import Card from "@/components/modules/category/ProductCard";
import Pagination from "@/components/shared/Pagination";
import styles from "@/styles/category/category.module.css";

const PAGE_SIZE = 15;

export default function ProductList({ products }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const paginatedProducts = products.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  );

  return (
    <>
      <div className={styles["all-products-left-wrapper"]}>
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((product) => (
            <Card key={product._id} product={product} />
          ))
        ) : (
          <p className={styles["not-found"]}>محصولی یافت نشد</p>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination
          totalItems={products}
          pageSize={PAGE_SIZE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </>
  );
}
