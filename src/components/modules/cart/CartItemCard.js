"use client";

import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import styles from "./CartItemCard.module.css";

const formatPrice = (value) =>
  Math.max(0, Number(value) || 0).toLocaleString("fa-IR");

export default function CartItemCard({ item, onInc, onDec, onRemove }) {
  const count = Math.max(1, Number(item?.count) || 1);
  const price = Math.max(0, Number(item?.price) || 0);
  const stockValue = Number(item?.stock);
  const hasStockLimit =
    item?.stock !== undefined &&
    item?.stock !== null &&
    Number.isFinite(stockValue);
  const canIncrement = !hasStockLimit || count < stockValue;

  return (
    <article className={styles.productItem}>
      <div className={styles.productImage}>
        {item?.img ? (
          <img src={item.img} alt={item?.name || "محصول"} loading="lazy" />
        ) : (
          <span>بدون تصویر</span>
        )}
      </div>

      <div className={styles.productContent}>
        <div className={styles.productHeading}>
          <h3>{item?.name || "محصول بدون عنوان"}</h3>
          {hasStockLimit && (
            <span
              className={stockValue > 0 ? styles.stockInfo : styles.outOfStock}
            >
              {stockValue > 0
                ? `موجودی: ${stockValue.toLocaleString("fa-IR")} عدد`
                : "ناموجود"}
            </span>
          )}
        </div>

        <div className={styles.productFooter}>
          <div className={styles.price}>
            <strong>{formatPrice(price)}</strong>
            <span>تومان</span>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantity} aria-label="تعداد محصول">
              <button
                type="button"
                onClick={onInc}
                disabled={!canIncrement}
                aria-label="افزایش تعداد"
              >
                <FiPlus />
              </button>
              <span>{count.toLocaleString("fa-IR")}</span>
              <button
                type="button"
                onClick={onDec}
                disabled={count <= 1}
                aria-label="کاهش تعداد"
              >
                <FiMinus />
              </button>
            </div>
            <button
              type="button"
              className={styles.removeButton}
              onClick={onRemove}
              aria-label={`حذف ${item?.name || "محصول"} از سبد خرید`}
              title="حذف محصول"
            >
              <FiTrash2 />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
