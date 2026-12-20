
"use client";

import styles from "./orders.module.css";

const tabs = [
  { label: "سفارش‌های جاری", value: 0 },
  { label: "تحویل داده شده", value: 1 },
  { label: "مرجوع شده", value: 2 },
];

const getOrderTab = (status) => {
  if (status === "delivered") return 1;

  if (["canceled", "cancelled", "returned"].includes(status)) return 2;

  return 0;
};

export default function OrderFilter({ active, onChange, orders = [] }) {
  const counts = tabs.map(
    (tab) => orders.filter((order) => getOrderTab(order.status) === tab.value).length,
  );

  return (
    <div className={styles["order-filters"]} role="group" aria-label="فیلتر سفارش‌ها">
      {tabs.map((tab, index) => (
        <button
          key={tab.value}
          type="button"
          className={`${styles["order-filter"]} ${
            active === tab.value ? styles["order-filter-active"] : ""
          }`}
          onClick={() => onChange(tab.value)}
          aria-pressed={active === tab.value}
        >
          <span>{tab.label}</span>
          <span className={styles["order-filter-count"]}>
            {counts[index].toLocaleString("fa-IR")}
          </span>
        </button>
      ))}
    </div>
  );
}
