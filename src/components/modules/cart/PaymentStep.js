"use client";

import { useState } from "react";
import { FaCreditCard, FaBoxOpen, FaUniversity } from "react-icons/fa";
import InvoiceBox from "./InvoiceBox";
import styles from "./payment-step.module.css";

const PAYMENT_METHODS = [
  {
    value: "online",
    label: "پرداخت آنلاین",
    description: "پرداخت از طریق درگاه بانکی",
    Icon: FaCreditCard,
  },
  {
    value: "cod",
    label: "پرداخت در محل",
    description: "پرداخت هنگام تحویل سفارش",
    Icon: FaBoxOpen,
  },
  {
    value: "card",
    label: "کارت به کارت",
    description: "واریز به حساب فروشگاه",
    Icon: FaUniversity,
  },
];

export default function PaymentStep({
  totalPrice,
  discount,
  shipping,
  payable,
  onSubmitOrder,
  isSubmitting,
  error,
}) {
  const [method, setMethod] = useState("online");

  return (
    <section className={styles.wrapper}>
      <div className={styles.layout}>
        <div className={styles.paymentContent}>
          <div className={styles.heading}>
            <h2>روش پرداخت</h2>
            <p>روش پرداخت سفارش خود را انتخاب کنید.</p>
          </div>
          <div className={styles.methods}>
            {PAYMENT_METHODS.map(({ value, label, description, Icon }) => (
              <label
                key={value}
                className={`${styles.methodCard} ${method === value ? styles.active : ""}`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={value}
                  checked={method === value}
                  onChange={() => setMethod(value)}
                />
                <span className={styles.iconBox}>
                  <Icon />
                </span>
                <span className={styles.methodInfo}>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <span className={styles.radioMark} aria-hidden="true" />
              </label>
            ))}
          </div>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </div>

        <InvoiceBox
          totalPrice={totalPrice}
          discount={discount}
          shipping={shipping}
          payable={payable}
          step={3}
          onConfirm={() => onSubmitOrder(method)}
          loading={isSubmitting}
          disabled={isSubmitting}
        />
      </div>
    </section>
  );
}
