import Link from "next/link";
import {
  FaCheckCircle,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClipboardList,
} from "react-icons/fa";
import styles from "./order-complete.module.css";

const formatPrice = (value) =>
  Math.max(0, Number(value) || 0).toLocaleString("fa-IR");
const paymentLabels = {
  online: "پرداخت آنلاین",
  cod: "پرداخت در محل",
  card: "کارت به کارت",
};

export default function OrderComplete({ order }) {
  if (!order || typeof order !== "object") {
    return (
      <section className={styles.wrapper}>
        <div className={styles.card}>
          <h2>سفارش ثبت شده است</h2>
          <p>
            اطلاعات جزئیات سفارش در دسترس نیست. برای پیگیری سفارش وارد حساب
            کاربری خود شوید.
          </p>
          <Link href="/" className={styles.backButton}>
            بازگشت به فروشگاه
          </Link>
        </div>
      </section>
    );
  }

  const items = Array.isArray(order.items) ? order.items : [];
  const shippingAddress = order.shippingAddress || {};
  const user = order.user || {};
  const orderId = String(order._id || order.id || "");
  const createdAt = order.createdAt ? new Date(order.createdAt) : null;
  const validDate = createdAt && !Number.isNaN(createdAt.getTime());
  const recipient =
    [user.firstName, user.lastName].filter(Boolean).join(" ") ||
    shippingAddress.name ||
    "—";

  return (
    <section className={styles.wrapper}>
      <div className={styles.successBox}>
        <FaCheckCircle className={styles.successIcon} aria-hidden="true" />
        <h2>سفارش با موفقیت ثبت شد</h2>
        <p>از خرید شما متشکریم. جزئیات سفارش شما در ادامه آمده است.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.column}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <FaClipboardList />
              <h3>خلاصه سفارش</h3>
            </div>
            <div className={styles.row}>
              <span>شماره سفارش</span>
              <strong>#{orderId ? orderId.slice(-6) : "—"}</strong>
            </div>
            <div className={styles.row}>
              <span>تاریخ ثبت</span>
              <strong>
                {validDate
                  ? createdAt.toLocaleDateString("fa-IR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "—"}
              </strong>
            </div>
            <div className={styles.orderItems}>
              {items.map((item, index) => {
                const product = item.product || {};
                const itemId = item._id || product._id || product.id || index;
                const title = product.title || product.name || "محصول";
                const unitPrice = Number(product.price ?? item.price) || 0;
                return (
                  <div className={styles.row} key={itemId}>
                    <span>
                      {title} × {Number(item.count) || 1}
                    </span>
                    <strong>
                      {formatPrice(unitPrice * (Number(item.count) || 1))} تومان
                    </strong>
                  </div>
                );
              })}
            </div>
            <div className={styles.row}>
              <span>مبلغ پرداختی نهایی</span>
              <strong className={styles.finalPrice}>
                {formatPrice(order.payable)} تومان
              </strong>
            </div>
            <div className={styles.row}>
              <span>وضعیت پرداخت</span>
              <strong
                className={
                  order.status === "paid"
                    ? styles.successText
                    : styles.pendingText
                }
              >
                {order.status === "paid" ? "پرداخت موفق" : "در انتظار پرداخت"}
              </strong>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <FaMoneyBillWave />
              <h3>جزئیات پرداخت</h3>
            </div>
            <div className={styles.row}>
              <span>روش پرداخت</span>
              <strong>
                {paymentLabels[order.paymentMethod] ||
                  order.paymentMethod ||
                  "—"}
              </strong>
            </div>
            <div className={styles.row}>
              <span>شناسه سفارش</span>
              <strong className={styles.orderCode}>{orderId || "—"}</strong>
            </div>
          </section>
        </div>

        <div className={styles.column}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <FaMapMarkerAlt />
              <h3>آدرس و ارسال</h3>
            </div>
            <div className={styles.row}>
              <span>تحویل‌گیرنده</span>
              <strong>{recipient}</strong>
            </div>
            <div className={styles.row}>
              <span>شماره تماس</span>
              <strong>{shippingAddress.phone || "—"}</strong>
            </div>
            <div className={styles.addressBox}>
              <span>نشانی</span>
              <p>
                {[
                  shippingAddress.province,
                  shippingAddress.city,
                  shippingAddress.address,
                ]
                  .filter(Boolean)
                  .join("، ") || "—"}
              </p>
            </div>
            <div className={styles.row}>
              <span>کد پستی</span>
              <strong>{shippingAddress.postalCode || "—"}</strong>
            </div>
            <div className={styles.row}>
              <span>هزینه ارسال</span>
              <strong>{formatPrice(order.shipping)} تومان</strong>
            </div>
          </section>
        </div>
      </div>

      <div className={styles.actions}>
        <Link href="/" className={styles.backButton}>
          بازگشت به فروشگاه
        </Link>
      </div>
    </section>
  );
}
