
"use client";

import Link from "next/link";
import styles from "./Table.module.css";

const statusConfig = {
  cart: { label: "سبد خرید", icon: "/icons/cart.svg" },
  "pending-payment": { label: "در انتظار پرداخت", icon: "/icons/pending.svg" },
  paid: { label: "پرداخت شده", icon: "/icons/icon24.svg" },
  processing: { label: "در حال پردازش", icon: "/icons/icon20.svg" },
  shipped: { label: "ارسال شده", icon: "/icons/shipped.svg" },
  delivered: { label: "تحویل داده شده", icon: "/icons/delivered.svg" },
  cancelled: { label: "لغو شده", icon: "/icons/icon23.svg" },
};

function Table({ orders }) {
  const formatPrice = (price) => `${price?.toLocaleString("fa-IR")} تومان`;

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className={styles["admin-table-wrapper"]}>
      <table className={styles["admin-table"]}>
        <thead className={styles["admin-table__head"]}>
          <tr className={styles["admin-table__row"]}>
            <th className={styles["admin-table__cell"]}>#</th>
            <th className={styles["admin-table__cell"]}>نام کاربر</th>
            <th className={styles["admin-table__cell"]}>زمان ثبت سفارش</th>
            <th className={styles["admin-table__cell"]}>محصولات</th>
            <th className={styles["admin-table__cell"]}>وضعیت</th>
            <th className={styles["admin-table__cell"]}>مبلغ</th>
          </tr>
        </thead>

        <tbody className={styles["admin-table__body"]}>
          {orders.slice(0, 5).map((order, index) => (
            <tr key={order._id} className={styles["admin-table__row"]}>
              <td className={styles["admin-table__cell"]}>{index + 1}</td>

              <td className={styles["admin-table__cell"]}>
                {order.user.firstName} {order.user.lastName}
              </td>

              <td className={styles["admin-table__cell"]}>
                {formatDate(order.createdAt)}
              </td>

              <td className={styles["admin-table__cell"]}>
                {order.items.length > 2 ? (
                  <details className={styles["product-dropdown"]}>
                    <summary className={styles["product-summary"]}>
                      {order.items[0].product.title} و {order.items.length - 1}{" "}
                      محصول دیگر
                    </summary>

                    <div className={styles["product-list-expanded"]}>
                      {order.items.map((item) => (
                        <div key={item._id} className={styles["product-item"]}>
                          <Link
                            href={`/products/${item.product.category.slug}/${item.product._id}`}
                          >
                            {item.product.title} ({item.count} عدد)
                          </Link>
                        </div>
                      ))}
                    </div>
                  </details>
                ) : (
                  order.items.map((item) => (
                    <div key={item._id} className={styles["product-item"]}>
                      <Link
                        href={`/products/${item.product.category.slug}/${item.product._id}`}
                      >
                        {item.product.title} ({item.count} عدد)
                      </Link>
                    </div>
                  ))
                )}
              </td>

              <td className={styles["admin-table__cell"]}>
                {(() => {
                  const config = statusConfig[order.status] || {
                    label: order.status,
                    icon: "/icons/default.svg",
                  };

                  return (
                    <span
                      className={`${styles.status} ${styles[`status--${order.status}`] || styles["status--default"]}`}
                    >
                      <img src={config.icon} alt="" />
                      {config.label}
                    </span>
                  );
                })()}
              </td>

              <td
                className={`${styles["admin-table__cell"]} ${styles["admin-table__cell--price"]}`}
              >
                {formatPrice(order.payable)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
