
import Link from "next/link";
import {
  FiHeart,
  FiLayers,
  FiStar,
} from "react-icons/fi";
import styles from "./NewProductBox.module.css";

function NewProductBox({ data }) {
  if (!data?._id || !data?.category?.slug) return null;

  const productHref = `/products/${data.category.slug}/${data._id}`;

  const price = Number(data.price);
  const originalPrice = Number(data.originalPrice);

  const hasPrice = Number.isFinite(price) && price > 0;
  const hasDiscount =
    Number.isFinite(originalPrice) &&
    originalPrice > price &&
    hasPrice;

  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const formattedPrice = hasPrice
    ? price.toLocaleString("fa-IR")
    : "قیمت نامشخص";

  const formattedOriginalPrice = hasDiscount
    ? originalPrice.toLocaleString("fa-IR")
    : null;

  const formattedScore =
    typeof data.score === "number"
      ? data.score.toLocaleString("fa-IR")
      : data.score || "۰";

  const specifications = Array.isArray(data.specifications)
    ? data.specifications.filter(Boolean).slice(0, 3)
    : typeof data.specifications === "string"
      ? [data.specifications]
      : [];

  const colors = Array.isArray(data.colors)
    ? data.colors.filter(Boolean).slice(0, 4)
    : [];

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

          <div className={styles.productBadges}>
            {data.isBestseller && (
              <span className={`${styles.badge} ${styles.bestsellerBadge}`}>
                پرفروش
              </span>
            )}

            {data.isNew && (
              <span className={`${styles.badge} ${styles.newBadge}`}>
                جدید
              </span>
            )}

            {hasDiscount && (
              <span className={`${styles.badge} ${styles.discountBadge}`}>
                {discountPercent.toLocaleString("fa-IR")}٪ تخفیف
              </span>
            )}
          </div>
        </div>

        <div className={styles.productImageWrapper}>
          <img
            className={styles.productImage}
            src={data.img || "/images/bset-sell-laptops/item3.png"}
            alt={data.title || "محصول"}
            loading="lazy"
          />
        </div>

        <div className={styles.productDetails}>
          <h3 className={styles.productTitle}>
            {data.title || "محصول بدون عنوان"}
          </h3>

          {data.brand && (
            <span className={styles.productBrand}>
              {data.brand}
            </span>
          )}

          {specifications.length > 0 && (
            <ul className={styles.productSpecifications}>
              {specifications.map((specification, index) => (
                <li key={`${specification}-${index}`}>
                  {specification}
                </li>
              ))}
            </ul>
          )}

          <div className={styles.productMeta}>
            <span className={styles.productRating}>
              <FiStar aria-hidden="true" />
              {formattedScore}
            </span>

            {colors.length > 0 && (
              <div className={styles.productColors} aria-label="رنگ‌بندی محصول">
                {colors.map((color, index) => {
                  const colorValue =
                    typeof color === "string" ? color : color.value;

                  if (!colorValue) return null;

                  return (
                    <span
                      key={`${colorValue}-${index}`}
                      className={styles.colorDot}
                      style={{ "--product-color": colorValue }}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <div className={styles.productPrice}>
            {hasDiscount && (
              <span className={styles.originalPrice}>
                {formattedOriginalPrice}
              </span>
            )}

            <div className={styles.currentPrice}>
              <strong>{formattedPrice}</strong>
              <span>تومان</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default NewProductBox;
