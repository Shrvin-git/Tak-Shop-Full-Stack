
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { showSwal } from "@/utils/helper";
import styles from "./Login.module.css";

export default function Login({
  onForgotPassword,
  onGoogleLogin,
  onPhoneLogin,
  showRegisterForm,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const router = useRouter();
  const shakeTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (shakeTimer.current) {
        clearTimeout(shakeTimer.current);
      }
    };
  }, []);

  const triggerShake = () => {
    setShake(false);

    if (shakeTimer.current) {
      clearTimeout(shakeTimer.current);
    }

    requestAnimationFrame(() => {
      setShake(true);

      shakeTimer.current = setTimeout(() => {
        setShake(false);
      }, 450);
    });
  };

  const loginUser = async (e) => {
    e.preventDefault();

    if (loading) return;

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !password) {
      triggerShake();
      return showSwal(
        "خطا",
        "ایمیل و رمز عبور الزامی است.",
        "error",
        "باشه"
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      triggerShake();
      return showSwal(
        "خطا",
        "فرمت ایمیل واردشده معتبر نیست.",
        "error",
        "باشه"
      );
    }

    if (password.length < 6) {
      triggerShake();
      return showSwal(
        "خطا",
        "رمز عبور باید حداقل ۶ کاراکتر باشد.",
        "error",
        "باشه"
      );
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setEmail("");
        setPassword("");

        return showSwal(
          "موفق",
          "با موفقیت وارد شدید.",
          "success",
          "باشه",
          () => router.push("/")
        );
      }

      triggerShake();

      return showSwal(
        "خطا",
        data.message || "ورود ناموفق بود. دوباره تلاش کنید.",
        "error",
        "باشه"
      );
    } catch {
      triggerShake();

      return showSwal(
        "خطا",
        "مشکلی در ارتباط با سرور به وجود آمد. لطفاً دوباره تلاش کنید.",
        "error",
        "باشه"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.overlayLayer} />

      <section
        className={`${styles.loginCard} ${shake ? styles.shake : ""}`}
      >
        <Link href="/" className={styles.logo}>
          <img src="/logo/Vector.png" alt="تک شاپ" />
          <span>تک شاپ</span>
        </Link>

        <div className={styles.loginHeading}>
          <h1>ورود به حساب کاربری</h1>
          <p>برای ادامه، اطلاعات حساب کاربری خود را وارد کنید.</p>
        </div>

        <div className={styles.registerPrompt}>
          <span>هیچ اکانتی ندارید؟</span>
          <button
            type="button"
            onClick={showRegisterForm}
            className={styles.registerButton}
          >
            ثبت‌نام کنید
          </button>
        </div>

        <form className={styles.loginForm} onSubmit={loginUser}>
          <div className={styles.inputGroup}>
            <label htmlFor="login-email">ایمیل</label>
            <input
              id="login-email"
              type="email"
              placeholder="ایمیل خود را وارد کنید"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              inputMode="email"
              dir="ltr"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="login-password">رمز عبور</label>

            <div className={styles.passwordWrapper}>
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="رمز عبور خود را وارد کنید"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                dir="ltr"
                required
              />

              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword((value) => !value)}
                aria-label={
                  showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className={styles.formOptions}>
            <label className={styles.remember}>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>مرا به خاطر بسپار</span>
            </label>

            <button
              type="button"
              className={styles.forgotButton}
              onClick={onForgotPassword}
            >
              فراموشی رمز عبور
            </button>
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? "در حال ورود..." : "ورود به حساب"}
          </button>

          <div className={styles.divider}>
            <span />
            <p>یا ورود با</p>
            <span />
          </div>

          <div className={styles.socialButtons}>
            <button
              type="button"
              onClick={onGoogleLogin}
              disabled={loading}
            >
              گوگل
            </button>

            <button
              type="button"
              onClick={onPhoneLogin}
              disabled={loading}
            >
              تلفن
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
