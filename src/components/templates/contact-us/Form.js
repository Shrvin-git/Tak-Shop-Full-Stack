
"use client";

import { useState } from "react";
import styles from "./Form.module.css";
import { showSwal } from "@/utils/helper";

function Form() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderCode, setOrderCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitMessage = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");

    const trimmedFullName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const trimmedOrderCode = orderCode.trim();
    const trimmedMessage = message.trim();

    if (trimmedFullName.length < 3) {
      return setError("لطفاً نام و نام خانوادگی معتبر وارد کنید.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      return setError("ایمیل معتبر نیست.");
    }

    const phoneRegex = /^09\d{9}$/;

    if (!phoneRegex.test(trimmedPhone)) {
      return setError("شماره تماس معتبر نیست.");
    }

    if (trimmedMessage.length < 5) {
      return setError("متن پیام خیلی کوتاه است.");
    }

    if (trimmedOrderCode && trimmedOrderCode.length < 4) {
      return setError("کد سفارش معتبر نیست.");
    }

    try {
      setLoading(true);

      const res = await fetch("/api/contact-us", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: trimmedFullName,
          email: trimmedEmail,
          phone: trimmedPhone,
          orderCode: trimmedOrderCode || null,
          message: trimmedMessage,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "خطا در ارسال پیام");
      }

      showSwal(
        "موفق",
        "پیام شما با موفقیت ارسال شد",
        "success",
        "مرسی"
      );

      setFullName("");
      setEmail("");
      setPhone("");
      setOrderCode("");
      setMessage("");
      setError("");
    } catch (err) {
      setError(err?.message || "مشکلی در ارسال پیام رخ داده است.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles["contact-us-left"]}>
      <h2 className={styles["contact-us-left-title"]}>
        <img src="/logo/Vector.png" alt="" />
        تک‌شاپ
      </h2>

      <p className={styles.sss}>
        شما می‌توانید سفارش خود را پیگیری کنید یا اینکه سؤالی بپرسید.
      </p>

      <form onSubmit={submitMessage}>
        <div className={styles["inpust-items"]}>
          <label htmlFor="contact-name">نام و نام خانوادگی</label>

          <div className={styles.input_container}>
            <img src="/svgs/user-icon.svg" alt="" />

            <input
              id="contact-name"
              name="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="نام و نام خانوادگی خود را وارد کنید"
              required
            />
          </div>
        </div>

        <div className={styles["inpust-items"]}>
          <label htmlFor="contact-email">ایمیل</label>

          <div className={styles.input_container}>
            <img src="/svgs/gmail-icon.svg" alt="" />

            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل خود را وارد کنید"
              required
            />
          </div>
        </div>

        <div className={styles["inpust-items"]}>
          <label htmlFor="contact-phone">شماره تماس</label>

          <div className={styles.input_container}>
            <img src="/svgs/phon-number.svg" alt="" />

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="شماره تماس خود را وارد کنید"
              required
            />
          </div>
        </div>

        <div className={styles["inpust-items"]}>
          <label htmlFor="contact-order">
            شماره سفارش (اختیاری)
          </label>

          <div className={styles.input_container}>
            <img src="/svgs/user-icon.svg" alt="" />

            <input
              id="contact-order"
              name="orderCode"
              type="text"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              placeholder="شماره سفارش خود را وارد کنید"
            />
          </div>
        </div>

        <div className={styles["input-text"]}>
          <label htmlFor="contact-message">متن پیام</label>

          <div className={`${styles.input_container} ${styles["input-textarea"]}`}>
            <textarea
              id="contact-message"
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="متن پیام خود را وارد کنید..."
              required
            />
          </div>
        </div>

        {error && (
          <p className={styles["form-error"]} role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className={styles["send-message"]}
          disabled={loading}
        >
          {loading ? "در حال ارسال..." : "ارسال پیام"}
        </button>
      </form>
    </div>
  );
}

export default Form;
