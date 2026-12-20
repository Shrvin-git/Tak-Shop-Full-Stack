
"use client";

import { showSwal } from "@/utils/helper";
import styles from "./WishListProductCard.module.css";
import Link from "next/link";
import { useState } from "react";
import {
  FiShoppingCart,
  FiTrash2,
  FiTruck,
  FiStar,
} from "react-icons/fi";

function WishListProductCard({
  _id,
  favoriteId,
  title,
  score,
  price,
  discountPrice,
  category,
  images,
  onDelete,
}) {
  const [deleting, setDeleting] = useState(false);

  const mainImage =
    images && images.length > 0
      ? images[0]
      : "https://dkstatics-public.digikala.com/digikala-products/6ac95f2a849d0ce48f3bc30bf02794b0c24eaafe_1761203492.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/quality,q_90";

  const hasDiscount =
    Number(discountPrice) > Number(price) && Number(price) > 0;

  const discountPercent = hasDiscount
    ? Math.round(
        ((Number(discountPrice) - Number(price)) /
          Number(discountPrice)) *
          100
      )
    : 0;

  const formattedPrice = Number(price || 0).toLocaleString("fa-IR");
  const formattedDiscountPrice = Number(
    discountPrice || 0
  ).toLocaleString("fa-IR");

  const deleteProduct = async () => {
    if (deleting) return;

    setDeleting(true);

    try {
      const res = await fetch(`/api/wishlist/${favoriteId}`, {
        method: "DELETE",
      });

      if (res.status === 200) {
        onDelete?.(favoriteId);

        showSwal(
          "موفق",
          "محصول با موفقیت از علاقه‌مندی‌های شما حذف شد",
          "success",
          "مرسی"
        );
      } else {
        throw new Error("حذف محصول با خطا مواجه شد");
      }
    } catch (error) {
      console.error(error);

      showSwal(
        "خطا",
        "حذف محصول انجام نشد. لطفاً دوباره تلاش کنید.",
        "error",
        "متوجه شدم"
      );
    } finally {
      setDeleting(false);
    }
  };

  if (!category?.slug || !_id) return null;

  return (
    <article className={styles["wishlist-card"]}>
      <Link
        href={`/products/${category.slug}/${_id}`}
        className={styles["product-link"]}
      >
        <div className={styles["product-image-wrapper"]}>
          {hasDiscount && (
            <span className={styles["discount-badge"]}>
              {discountPercent.toLocaleString("fa-IR")}٪ تخفیف
            </span>
          )}

          <img
            src={mainImage}
            alt={title || "محصول"}
            className={styles["product-image"]}
            loading="lazy"
          />
        </div>

        <div className={styles["product-info"]}>
          <h3 className={styles["product-title"]}>{title}</h3>

          <div className={styles["product-meta"]}>
            <span className={styles["shipping-info"]}>
              <FiTruck />
              ارسال رایگان
            </span>

            {score !== undefined && score !== null && (
              <span className={styles["product-rating"]}>
                <FiStar />
                {score}
              </span>
            )}
          </div>

          <div className={styles["product-pricing"]}>
            {hasDiscount && (
              <span className={styles["old-price"]}>
                <del>{formattedDiscountPrice}</del>
                <small>تومان</small>
              </span>
            )}

            <div className={styles["current-price"]}>
              <strong>{formattedPrice}</strong>
              <span>تومان</span>
            </div>
          </div>
        </div>
      </Link>

      <div className={styles["card-actions"]}>
        <button
          type="button"
          className={styles["cart-button"]}
          onClick={() =>
            showSwal(
              "اطلاع",
              "قابلیت افزودن به سبد خرید در این بخش هنوز پیاده‌سازی نشده است.",
              "info",
              "متوجه شدم"
            )
          }
        >
          <FiShoppingCart />
          <span>افزودن به سبد خرید</span>
        </button>

        <button
          type="button"
          className={styles["delete-button"]}
          onClick={deleteProduct}
          disabled={deleting}
        >
          <FiTrash2 />
          <span>{deleting ? "در حال حذف..." : "حذف"}</span>
        </button>
      </div>
    </article>
  );
}

export default WishListProductCard;
