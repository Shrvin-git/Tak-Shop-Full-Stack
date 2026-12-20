"use client";

import styles from "./MobileMenu.module.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiHome,
  FiSettings,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";

export default function MobileMenu() {
  const pathname = usePathname();
  const [userInfo, setUserInfo] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setShowProfileMenu(false);
  }, [pathname]);

  useEffect(() => {
    const controller = new AbortController();

    async function getUser() {
      try {
        const res = await fetch("/api/auth/me", { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        setUserInfo(data?.user || null);
      } catch (error) {
        if (error.name !== "AbortError") setUserInfo(null);
      }
    }

    getUser();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartCount(Array.isArray(cart) ? cart.length : 0);
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const isActive = (href, exact = false) =>
    exact ? pathname === href : pathname?.startsWith(href);

  return (
    <nav className={styles.menuMobileBottom} aria-label="منوی موبایل">
      <div className={styles.menuMobileItems}>
        <Link href="/" className={isActive("/", true) ? styles.menuActive : ""}>
          <FiHome aria-hidden="true" />
          <span>خانه</span>
        </Link>
      </div>

      <div className={styles.menuMobileItems}>
        <Link
          href="/products"
          className={isActive("/products") ? styles.menuActive : ""}
        >
          <FiGrid aria-hidden="true" />
          <span>دسته بندی</span>
        </Link>
      </div>

      <div className={styles.menuMobileItems}>
        <Link href="/cart" className={isActive("/cart") ? styles.menuActive : ""}>
          <span className={styles.mobileCartIcon}>
            <FiShoppingCart aria-hidden="true" />
            {cartCount > 0 && (
              <span className={styles.mobileCartBadge}>{cartCount}</span>
            )}
          </span>
          <span>سبد خرید</span>
        </Link>
      </div>

      <div className={styles.menuMobileItems}>
        {!userInfo ? (
          <Link
            href="/login-register"
            className={isActive("/login-register") ? styles.menuActive : ""}
          >
            <FiUser aria-hidden="true" />
            <span>ورود</span>
          </Link>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setShowProfileMenu((prev) => !prev)}
              className={styles.mobileProfile}
              aria-expanded={showProfileMenu}
              aria-haspopup="menu"
            >
              {userInfo.profileImage ? (
                <span className={styles.mobileProfileImage}>
                  <img src={userInfo.profileImage} alt="" />
                </span>
              ) : (
                <FiUser aria-hidden="true" />
              )}
              <span>پروفایل</span>
            </button>

            {showProfileMenu && (
              <div className={styles.mobileProfileMenu} role="menu">
                {userInfo.role === "ADMIN" && (
                  <Link href="/p-admin" onClick={() => setShowProfileMenu(false)}>
                    <FiSettings aria-hidden="true" />
                    پنل ادمین
                  </Link>
                )}
                <Link href="/p-user" onClick={() => setShowProfileMenu(false)}>
                  <FiUser aria-hidden="true" />
                  پنل کاربر
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
}
