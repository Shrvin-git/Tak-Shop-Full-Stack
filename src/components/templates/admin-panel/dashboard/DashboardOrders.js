
"use client";

import ShowAll from "@/components/modules/showAll/ShowAll";
import Box from "@/components/templates/admin-panel/index/Box";
import ChartBox from "@/components/templates/admin-panel/index/ChartBox";
import Table from "@/components/templates/admin-panel/index/Table";
import styles from "@/styles/p-admin/dashboard.module.css";
import { useState } from "react";

function DashboardOrders({ users, products, initialOrders }) {
  const [orders] = useState(initialOrders);

  const totalUsers = users.length;
  const activeUsers = users.filter((user) => !user.isBan).length;
  const activeUsersPercent =
    totalUsers > 0 ? Math.round((activeUsers / totalUsers) * 100) : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const ordersToday = orders.filter(
    (order) => new Date(order.createdAt) >= today
  );

  const paidOrdersToday = ordersToday.filter(
    (order) => order.status === "paid"
  );

  const dailySales = paidOrdersToday.reduce(
    (sum, order) => sum + order.payable,
    0
  );

  const dailySalesPercent =
    ordersToday.length > 0
      ? Math.round((paidOrdersToday.length / ordersToday.length) * 100)
      : 0;

  const totalOrdersCount = orders.length;
  const paidOrders = orders.filter(
    (order) => order.status === "paid"
  ).length;

  const paidOrdersPercent =
    totalOrdersCount > 0
      ? Math.round((paidOrders / totalOrdersCount) * 100)
      : 0;

  const totalProductsCount = products.length;
  const availableProducts = products.filter((product) => product.stock > 0);

  const availableProductsPercent =
    totalProductsCount > 0
      ? Math.round((availableProducts.length / totalProductsCount) * 100)
      : 0;

  return (
    <div className={styles["admin-page__content"]}>
      <div
        className={`${styles["admin-section"]} ${styles["admin-section--info"]}`}
      >
        <Box
          title="فروش روزانه"
          value={dailySales.toLocaleString()}
          percent={dailySalesPercent}
          description="تومان (سفارش‌های امروز)"
        />

        <Box
          title="سفارش‌های پرداخت شده"
          value={paidOrders}
          percent={paidOrdersPercent}
          description="از کل سفارش‌ها"
        />

        <Box
          title="کالاهای موجود"
          value={availableProducts.length}
          percent={availableProductsPercent}
          description="محصولات فعال"
        />

        <Box
          title="کاربران فعال"
          value={activeUsers}
          percent={activeUsersPercent}
          description="کاربران ثبت‌نامی"
        />
      </div>

      <div className={styles["dashboard-grid"]}>
        <ChartBox />
        <ChartBox />
        <ChartBox />
      </div>

      <div
        className={`${styles["admin-section"]} ${styles["admin-section--orders"]}`}
      >
        <h3>لیست آخرین سفارش‌ها</h3>

        <Table orders={orders} />

        <ShowAll href="/p-admin/orders" />
      </div>
    </div>
  );
}

export default DashboardOrders;
