import Link from "next/link";
import { FiHeart, FiLayers, FiStar } from "react-icons/fi";
import styles from "./OfferCard.module.css";

function OfferCard({ item }) {
  if (!item?._id || !item?.category?.slug) return null;

  const productHref = `/products/${item.category.slug}/${item._id}`;

  const price = Number(item.price);
  const discountPrice = Number(item.discountPrice);

  const hasValidPrices =
    Number.isFinite(price) &&
    Number.isFinite(discountPrice) &&
    price > 0 &&
    discountPrice > 0 &&
    discountPrice < price;

  const discountPercent = hasValidPrices
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  const formattedPrice =
    Number.isFinite(price) && price > 0
      ? price.toLocaleString("fa-IR")
      : null;

  const formattedDiscountPrice =
    Number.isFinite(discountPrice) && discountPrice > 0
      ? discountPrice.toLocaleString("fa-IR")
      : null;

  const formattedScore =
    typeof item.score === "number"
      ? item.score.toLocaleString("fa-IR")
      : item.score || "۰";

  return (
    <Link href={productHref} className={styles.productLink}>
      <article className={styles.productCard}>
        <div className={styles.cardTop}>
          <div className={styles.productActions}>
            <span className={styles.actionIcon} aria-label="علاقه‌مندی">
              <FiHeart aria-hidden="true" />
            </span>

            <span className={styles.actionIcon} aria-label="مقایسه محصول">
              <FiLayers aria-hidden="true" />
            </span>
          </div>

          {hasValidPrices && (
            <span className={`${styles.badge} ${styles.discountBadge}`}>
              {discountPercent.toLocaleString("fa-IR")}٪ تخفیف
            </span>
          )}
        </div>

        <div className={styles.productImageWrapper}>
          <img
            className={styles.productImage}
            src={item.images?.[33] || "/images/products/1.png"}
            alt={item.title || "محصول"}
            loading="lazy"
          />
        </div>

        <div className={styles.productDetails}>
          <h3 className={styles.productTitle}>
            {item.title || "محصول بدون عنوان"}
          </h3>

          <div className={styles.productPrice}>
            {hasValidPrices && (
              <div className={styles.originalPriceWrapper}>
                <span className={styles.productRating}>
                  <FiStar aria-hidden="true" />
                  {formattedScore}
                </span>

                <span className={styles.originalPrice}>
                  {formattedPrice}
                  <span>تومان</span>
                </span>
              </div>
            )}

            {!hasValidPrices && (
              <span className={styles.productRating}>
                <FiStar aria-hidden="true" />
                {formattedScore}
              </span>
            )}

            <div className={styles.currentPrice}>
              <strong>{formattedDiscountPrice || "قیمت نامشخص"}</strong>
              {formattedDiscountPrice && <span>تومان</span>}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default OfferCard;