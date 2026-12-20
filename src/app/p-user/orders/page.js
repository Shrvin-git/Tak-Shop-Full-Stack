
"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "@/components/templates/user-panel/orders/orders.module.css";
import UserPanelHeader from "@/components/modules/user-panel/UserPanelHeader";
import OrderFilter from "@/components/templates/user-panel/orders/OrderFilter";
import OrderCard from "@/components/templates/user-panel/orders/OrderCard";

const getOrderTab = (status) => {
  if (["delivered"].includes(status)) return 1;

  if (["canceled", "cancelled", "returned"].includes(status)) return 2;

  return 0;
};

export default function Page() {
  const [activeTab, setActiveTab] = useState(0);
  const [orders, setOrders] = useState([]);
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");

        if (!res.ok) {
          setUserInfo(null);
          return;
        }

        const data = await res.json();
        setUserInfo(data.user || null);
      } catch (err) {
        console.error("User fetch error:", err);
        setUserInfo(null);
      }
    };

    fetchUser();
  }, []);

  useEffect(() => {
    if (!userInfo?._id) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);

        const res = await fetch(`/api/orders/${userInfo._id}`);

        if (!res.ok) {
          setOrders([]);
          return;
        }

        const data = await res.json();

        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (err) {
        console.error("Orders fetch error:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userInfo?._id]);

  const filteredOrders = useMemo(
    () => orders.filter((order) => getOrderTab(order.status) === activeTab),
    [orders, activeTab],
  );

  if (loading) {
    return (
      <div className={styles["orders-loading"]}>
        <span className={styles["loading-spinner"]} />
        <p>در حال دریافت سفارش‌ها...</p>
      </div>
    );
  }

  return (
    <section className={styles["user-order"]}>
      <div className={styles["user-panel-header"]}>
        <UserPanelHeader
          title="سفارش‌های من"
          desc="در این بخش می‌توانید سفارش‌ها و وضعیت ارسال آن‌ها را مشاهده کنید."
        />
      </div>

      {orders.length > 0 ? (
        <div className={styles["user-order-wrapper"]}>
          <div className={styles["user-order-header"]}>
            <div className={styles["orders-heading"]}>
              <h2>تاریخچه سفارش‌ها</h2>
              <span>{orders.length.toLocaleString("fa-IR")} سفارش</span>
            </div>

            <OrderFilter
              active={activeTab}
              onChange={setActiveTab}
              orders={orders}
            />
          </div>

          {filteredOrders.length > 0 ? (
            <div className={styles["orders-list"]}>
              {filteredOrders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          ) : (
            <div className={styles["empty-orders"]}>
              <span className={styles["empty-orders-icon"]}>◇</span>
              <h3>سفارشی در این دسته وجود ندارد</h3>
              <p>در حال حاضر سفارشی برای نمایش در این بخش ثبت نشده است.</p>
            </div>
          )}
        </div>
      ) : (
        <div className={styles["empty-orders"]}>
          <span className={styles["empty-orders-icon"]}>◇</span>
          <h3>هنوز سفارشی ثبت نکرده‌اید</h3>
          <p>بعد از ثبت اولین سفارش، اطلاعات آن را می‌توانید از این بخش مشاهده کنید.</p>
        </div>
      )}
    </section>
  );
}
