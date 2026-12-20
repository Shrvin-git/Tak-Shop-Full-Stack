
import Link from "next/link";
import styles from "./orders.module.css";
import {
  FiCalendar,
  FiMapPin,
  FiPackage,
  FiTruck,
} from "react-icons/fi";

const statusInfo = {
  processing: {
    title: "در حال پردازش",
    progress: 40,
    className: "processing",
  },
  delivering: {
    title: "در حال ارسال",
    progress: 70,
    className: "delivering",
  },
  delivered: {
    title: "تحویل شده",
    progress: 100,
    className: "delivered",
  },
  unpaid: {
    title: "پرداخت نشده",
    progress: 10,
    className: "unpaid",
  },
  "pending-payment": {
    title: "پرداخت نشده",
    progress: 10,
    className: "unpaid",
  },
  canceled: {
    title: "لغو شده",
    progress: 0,
    className: "unpaid",
  },
  cancelled: {
    title: "لغو شده",
    progress: 0,
    className: "unpaid",
  },
  returned: {
    title: "مرجوع شده",
    progress: 0,
    className: "unpaid",
  },
};

export default function OrderCard({ order }) {
  if (!order) return null;

  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("fa-IR")
    : "نامشخص";

  const code = order._id?.slice(-6) || "------";
  const status = statusInfo[order.status] || statusInfo.processing;
  const items = Array.isArray(order.items) ? order.items : [];
  const address = order.shippingAddress?.address || "آدرس ثبت نشده";
  const payable = Number(order.payable || 0);

  const startDate = order.createdAt ? new Date(order.createdAt) : null;
  const endDate = order.createdAt ? new Date(order.createdAt) : null;

  if (startDate && !Number.isNaN(startDate.getTime())) {
    startDate.setDate(startDate.getDate() + 3);
  }

  if (endDate && !Number.isNaN(endDate.getTime())) {
    endDate.setDate(endDate.getDate() + 6);
  }

  const formatDate = (date) =>
    date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString("fa-IR")
      : "نامشخص";

  return (
    <article className={styles["order-card"]}>
      <div className={styles["order-card-header"]}>
        <div className={styles["order-card-title"]}>
          <span className={styles["order-card-icon"]}>
            <FiPackage />
          </span>

          <div>
            <h3>سفارش #{code}</h3>
            <span>{orderDate}</span>
          </div>
        </div>

        <span className={`${styles["order-status"]} ${styles[status.className]}`}>
          {status.title}
        </span>
      </div>

      <div className={styles["order-info-grid"]}>
        <div className={styles["order-info-item"]}>
          <span className={styles["order-info-icon"]}>
            <FiPackage />
          </span>
          <div>
            <span>مبلغ سفارش</span>
            <strong>{payable.toLocaleString("fa-IR")} تومان</strong>
          </div>
        </div>

        <div className={styles["order-info-item"]}>
          <span className={styles["order-info-icon"]}>
            <FiPackage />
          </span>
          <div>
            <span>تعداد محصولات</span>
            <strong>
              {items
                .reduce((sum, item) => sum + Number(item.count || 0), 0)
                .toLocaleString("fa-IR")}{" "}
              عدد
            </strong>
          </div>
        </div>

        <div className={styles["order-info-item"]}>
          <span className={styles["order-info-icon"]}>
            <FiTruck />
          </span>
          <div>
            <span>کد مرسوله</span>
            <strong>{order.trackingCode || `TS-${code}`}</strong>
          </div>
        </div>

        <div className={`${styles["order-info-item"]} ${styles["order-address"]}`}>
          <span className={styles["order-info-icon"]}>
            <FiMapPin />
          </span>
          <div>
            <span>آدرس تحویل</span>
            <strong title={address}>{address}</strong>
          </div>
        </div>
      </div>

      <div className={styles["order-delivery-section"]}>
        <div className={styles["delivery-estimate"]}>
          <span>زمان تقریبی تحویل</span>
          <div className={styles["delivery-date-range"]}>
            <div className={styles["delivery-date"]}>
              <strong>{formatDate(startDate)}</strong>
            </div>
            <span className={styles["delivery-separator"]}>تا</span>
            <div className={styles["delivery-date"]}>
              <strong>{formatDate(endDate)}</strong>
            </div>
          </div>
        </div>

        <div className={styles["order-progress"]}>
          <div className={styles["order-progress-header"]}>
            <strong className={styles[status.className]}>
              {status.title}
            </strong>
            <span>وضعیت سفارش</span>
          </div>

          <div className={styles["order-progress-track"]}>
            <span style={{ width: `${status.progress}%` }} />
          </div>
        </div>
      </div>

      <div className={styles["order-products-section"]}>
        <div className={styles["order-products-heading"]}>
          <h4>محصولات سفارش</h4>
          <span>{items.length.toLocaleString("fa-IR")} محصول</span>
        </div>

        <div className={styles["order-products-list"]}>
          {items.map((item, index) => {
            const product = item.product;

            if (!product) {
              return (
                <div
                  key={item._id || index}
                  className={styles["order-product-unavailable"]}
                >
                  <FiPackage />
                  <span>محصول در دسترس نیست</span>
                </div>
              );
            }

            const slug = product.category?.slug;
            const productId = product._id;
            const href =
              slug && productId ? `/products/${slug}/${productId}` : null;

            const image = Array.isArray(product.images)
              ? product.images[0]
              : null;

            const title = product.title || product.name || "محصول";

            const content = (
              <>
                <div className={styles["order-product-image"]}>
                  {image ? (
                    <img src={image} alt={title} />
                  ) : (
                    <FiPackage />
                  )}
                  <span>× {item.count || 1}</span>
                </div>
                <p>{title}</p>
              </>
            );

            return href ? (
              <Link
                href={href}
                key={item._id || index}
                className={styles["order-product"]}
                title={title}
              >
                {content}
              </Link>
            ) : (
              <div
                key={item._id || index}
                className={styles["order-product"]}
                title={title}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
