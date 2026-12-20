"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { showSwal } from "@/utils/helper";
import styles from "./SignUp.module.css";
import {
  FaUser,
  FaUserTag,
  FaEnvelope,
  FaPhoneAlt,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function getPasswordStrength(password) {
  if (!password) return { label: "", color: "transparent", width: "0%" };
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 10) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  const levels = [
    { label: "خیلی ضعیف", color: "#ff4f6d", width: "20%" },
    { label: "ضعیف", color: "#f9c349", width: "40%" },
    { label: "متوسط", color: "#f9c349", width: "60%" },
    { label: "قوی", color: "#4cd964", width: "80%" },
    { label: "عالی 💪", color: "#3ac7d4", width: "100%" },
  ];
  return levels[Math.min(Math.max(score - 1, 0), 4)];
}

const FIELDS = [
  {
    id: "signup-firstname",
    name: "firstName",
    label: "نام",
    icon: FaUser,
    type: "text",
    placeholder: "نام خود را وارد کنید",
    autoComplete: "given-name",
  },
  {
    id: "signup-lastname",
    name: "lastName",
    label: "نام خانوادگی",
    icon: FaUser,
    type: "text",
    placeholder: "نام خانوادگی خود را وارد کنید",
    autoComplete: "family-name",
  },
  {
    id: "signup-username",
    name: "userName",
    label: "نام کاربری",
    icon: FaUserTag,
    type: "text",
    placeholder: "نام کاربری را وارد کنید",
    autoComplete: "username",
  },
  {
    id: "signup-email",
    name: "email",
    label: "ایمیل",
    icon: FaEnvelope,
    type: "email",
    placeholder: "ایمیل خود را وارد کنید",
    autoComplete: "email",
    inputMode: "email",
  },
  {
    id: "signup-phone",
    name: "phone",
    label: "شماره موبایل",
    icon: FaPhoneAlt,
    type: "tel",
    placeholder: "شماره موبایل خود را وارد کنید",
    autoComplete: "tel",
    inputMode: "numeric",
  },
];

export default function SignUp({ showloginForm }) {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    phone: "",
  });
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);
  const router = useRouter();
  const shakeTimer = useRef(null);
  const strength = getPasswordStrength(password);

  useEffect(
    () => () => {
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    },
    [],
  );

  const triggerShake = () => {
    setShakeCard(false);
    if (shakeTimer.current) clearTimeout(shakeTimer.current);
    requestAnimationFrame(() => {
      setShakeCard(true);
      shakeTimer.current = setTimeout(() => setShakeCard(false), 450);
    });
  };

  const set = (key) => (e) => {
    const v =
      key === "phone"
        ? e.target.value.replace(/\D/g, "").slice(0, 11)
        : e.target.value;
    setValues((p) => ({ ...p, [key]: v }));
  };

  const submitRegister = async (e) => {
    e.preventDefault();
    if (loading) return;
    const fail = (m) => {
      triggerShake();
      showSwal("خطا", m, "error", "باشه");
    };
    const firstName = values.firstName.trim(),
      lastName = values.lastName.trim();
    const userName = values.userName.trim(),
      email = values.email.trim().toLowerCase(),
      phone = values.phone.trim();

    if (!/^[a-zA-Zآ-ی]{2,}$/.test(firstName))
      return fail("نام معتبر نیست (حداقل ۲ حرف).");
    if (!/^[a-zA-Zآ-ی]{2,}$/.test(lastName))
      return fail("نام خانوادگی معتبر نیست.");
    if (!/^[a-zA-Z0-9_]{4,}$/.test(userName))
      return fail(
        "نام کاربری باید حداقل ۴ کاراکتر و فقط شامل حروف انگلیسی، اعداد یا _ باشد.",
      );
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return fail("فرمت ایمیل معتبر نیست.");
    if (!/^09\d{9}$/.test(phone))
      return fail("شماره موبایل معتبر نیست؛ باید ۱۱ رقمی و با ۰۹ شروع شود.");
    if (password.length < 6)
      return fail("رمز عبور باید حداقل ۶ کاراکتر داشته باشد.");
    if (!agreed)
      return fail("برای ثبت‌نام ابتدا باید با قوانین و مقررات موافقت کنید.");

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          userName,
          email,
          phone,
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201) {
        showSwal("موفق", "ثبت‌نام با موفقیت انجام شد.", "success", "باشه", () =>
          router.push("/"),
        );
        return;
      }
      fail(data.message || "ثبت‌نام انجام نشد. لطفاً دوباره تلاش کنید.");
    } catch {
      fail("مشکلی در ارتباط با سرور به وجود آمد. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.signupRoot}>
      <div className={styles.overlayLayer} />
      <section
        className={`${styles.signupCard} ${shakeCard ? styles.errorShake : ""}`}
      >
        <Link href="/" className={styles.logo}>
          <Image src="/logo/Vector.png" alt="تک شاپ" width={36} height={36} />
          <span>تک شاپ</span>
        </Link>

        <div className={styles.signupHeading}>
          <h1>ساخت حساب کاربری</h1>
          <p>برای شروع، اطلاعات خود را وارد کنید.</p>
        </div>

        <div className={styles.loginPrompt}>
          <span>قبلاً ثبت‌نام کرده‌اید؟</span>
          <button
            type="button"
            className={styles.loginButton}
            onClick={showloginForm}
          >
            وارد شوید
          </button>
        </div>

        <form
          className={styles.signupForm}
          onSubmit={submitRegister}
          noValidate
        >
          <div className={styles.inputsGrid}>
            {FIELDS.map(
              ({
                id,
                name,
                label,
                icon: Icon,
                type,
                placeholder,
                autoComplete,
                inputMode,
              }) => {
                const key = name;
                return (
                  <div className={styles.inputGroup} key={id}>
                    <label htmlFor={id}>
                      <Icon className={styles.labelIcon} aria-hidden="true" />
                      {label}
                    </label>
                    <div className={styles.inputWrapper}>
                      <input
                        id={id}
                        className={styles.inputField}
                        type={type}
                        placeholder={placeholder}
                        value={values[key] ?? ""}
                        onChange={set(key)}
                        autoComplete={autoComplete}
                        inputMode={inputMode}
                        maxLength={key === "phone" ? 11 : undefined}
                        required
                      />
                    </div>
                  </div>
                );
              },
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="signup-password">
                <FaLock className={styles.labelIcon} aria-hidden="true" />
                رمز عبور
              </label>
              <div className={styles.inputWrapper}>
                <input
                  id="signup-password"
                  className={`${styles.inputField} ${styles.passwordField}`}
                  type={showPass ? "text" : "password"}
                  placeholder="رمز عبور خود را وارد کنید"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={
                    showPass ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                  }
                >
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>

          {password.length > 0 && (
            <div className={styles.passwordStrength}>
              <div className={styles.strengthLabel}>
                <span>قدرت رمز عبور</span>
                <span style={{ color: strength.color }}>{strength.label}</span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: strength.width,
                    backgroundColor: strength.color,
                  }}
                />
              </div>
            </div>
          )}

          <div className={styles.termsRow}>
            <input
              type="checkbox"
              className={styles.termsCheckbox}
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              id="signup-terms"
              required
            />
            <label htmlFor="signup-terms">
              با <a href="#">قوانین و مقررات</a> این سایت موافقم.
            </label>
          </div>

          <button
            className={styles.submitButton}
            type="submit"
            disabled={loading}
          >
            {loading ? (
              <>
                <span>در حال ثبت‌نام...</span>
                <span className={styles.spinner} />
              </>
            ) : (
              "ایجاد حساب کاربری"
            )}
          </button>
        </form>
      </section>
    </main>
  );
}
