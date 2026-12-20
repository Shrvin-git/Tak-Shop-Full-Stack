import Link from "next/link";
import { FiStar } from "react-icons/fi";
import styles from "./productCard.module.css";

function Card({ product }) {
  if (!product) return null;

  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;

  const finalPrice = hasDiscount ? product.discountPrice : product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100,
      )
    : 0;

  const formatPrice = (price) => {
    return new Intl.NumberFormat("fa-IR").format(price);
  };

  return (
    <Link
      className={styles.productLink}
      href={`/products/${product.category.slug}/${product._id}`}
    >
      <article className={styles.productCard}>
        <div className={styles.cardTop}>
          {hasDiscount && (
            <span className={`${styles.badge} ${styles.discountBadge}`}>
              {discountPercent.toLocaleString("fa-IR")}٪ تخفیف
            </span>
          )}
        </div>

        <div className={styles.productImageWrapper}>
          <img
            className={styles.productImage}
            src={product.images?.[0] || "/images/default/default-laptop.png"}
            alt={product.title}
            loading="lazy"
          />
        </div>

        <div className={styles.productDetails}>
          <h3 className={styles.productTitle}>{product.title}</h3>

          <div className={styles.productMeta}>
            <span className={styles.productShipping}>
              <img src="/svgs/post.svg" alt="" />
              {product.stock > 0 ? "رایگان" : "ناموجود"}
            </span>

            <span className={styles.productRating}>
              <FiStar aria-hidden="true" />
              {product.score || 0}
            </span>
          </div>

          <div className={styles.productPrice}>
            {hasDiscount && (
              <div className={styles.originalPriceWrapper}>
                <span className={styles.originalPrice}>
                  {formatPrice(product.price)}
                  <span>تومان</span>
                </span>
              </div>
            )}

            <div className={styles.currentPrice}>
              <strong>{formatPrice(finalPrice)}</strong>
              <span>تومان</span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default Card;
