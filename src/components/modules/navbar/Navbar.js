"use client";

import "@/components/modules/navbar/navbar.css";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiSearch,
  FiShoppingCart,
  FiSun,
  FiUser,
  FiX,
} from "react-icons/fi";

import { useTheme } from "@/providers/ThemeProvider";
import Search from "./Search";

import { CiCamera, CiHeadphones, CiMobile1, CiWifiOn } from "react-icons/ci";
import { FiHeadphones, FiWifi } from "react-icons/fi";
import { IoIosLaptop } from "react-icons/io";
import { IoGameControllerOutline } from "react-icons/io5";
import { VscWatch } from "react-icons/vsc";

const IconMap = {
  MobileSvg: CiMobile1,
  LaptopSvg: IoIosLaptop,
  LaptopAccesorySvg: IoGameControllerOutline,
  HeadsetSvg: CiHeadphones ,
  CameraSvg: CiCamera,
  SmartWatch: VscWatch,
  InternetSvg: CiWifiOn ,
};

const NAV_LINKS = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/blog", label: "بلاگ پست" },
  { href: "/offer", label: "تخفیف" },
  { href: "/about-us", label: "درباره ما" },
  { href: "/contact-us", label: "تماس با ما" },
];

function Navbar({ user }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [categories, setCategories] = useState([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showMobileMenuCategory, setShowMobileMenuCategory] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isShowMegaMenu, setIsShowMegaMenu] = useState("");
  const [userInfo, setUserInfo] = useState(null);

  const activeMenu = useMemo(
    () =>
      categories.find((item) => item.title === isShowMegaMenu) ||
      categories[0] ||
      null,
    [categories, isShowMegaMenu],
  );

  const brandList = useMemo(() => {
    const filter = activeMenu?.filters?.find((f) => f.name === "brand");
    return Array.isArray(filter?.options) ? filter.options : [];
  }, [activeMenu]);

  const priceList = useMemo(() => {
    const hasPrice = activeMenu?.filters?.some((f) => f.name === "price");
    return hasPrice ? ["فیلتر بازه قیمت"] : [];
  }, [activeMenu]);

  const performanceList = useMemo(() => {
    const group = activeMenu?.attributeGroups?.find(
      (g) => g.name === "performance",
    );
    return Array.isArray(group?.attributes)
      ? group.attributes.map((a) => a.label).filter(Boolean)
      : [];
  }, [activeMenu]);

  useEffect(() => {
    setShowMobileMenu(false);
    setShowMobileMenuCategory(false);
  }, [pathname]);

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

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUserInfo() {
      try {
        const res = await fetch("/api/auth/me", { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        setUserInfo(data?.user || null);
      } catch (error) {
        if (error.name !== "AbortError") setUserInfo(null);
      }
    }

    fetchUserInfo();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCategories() {
      try {
        const res = await fetch("/api/category", { signal: controller.signal });
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data?.allCategories)
          ? data.allCategories
          : [];
        setCategories(list);
        if (list[0]?.title) setIsShowMegaMenu(list[0].title);
      } catch (error) {
        if (error.name !== "AbortError") setCategories([]);
      }
    }

    fetchCategories();
    return () => controller.abort();
  }, []);

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-wrapper">
          <button
            type="button"
            onClick={() => setShowMobileMenu((prev) => !prev)}
            className="toggle-menu"
            aria-label={showMobileMenu ? "بستن منو" : "باز کردن منو"}
            aria-expanded={showMobileMenu}
          >
            {showMobileMenu ? <FiX /> : <FiMenu />}
          </button>

          <div
            className={`menu-mobile ${showMobileMenu ? "menu-mobile--open" : ""}`}
            aria-hidden={!showMobileMenu}
          >
            <ul className="list-items-mobile-wrapper">
              <li className="list-items">
                <Link href="/">صفحه اصلی</Link>
              </li>

              <li className="list-items">
                <button
                  type="button"
                  onClick={() => setShowMobileMenuCategory((prev) => !prev)}
                  className={`sss ${showMobileMenuCategory ? "sss-open" : ""}`}
                  aria-expanded={showMobileMenuCategory}
                >
                  دسته بندی کالاها
                  <FiChevronDown aria-hidden="true" />
                </button>

                <div
                  className={
                    showMobileMenuCategory
                      ? "mega-menu-mobile mega-menu-mobile--open"
                      : "mega-menu-mobile"
                  }
                >
                  {categories.map((item) => (
                    <div key={item._id} className="mega-meniu-mobile-items">
                      <Link href={item.slug ? `/categories/${item.slug}` : "/"}>
                        {item.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </li>

              {NAV_LINKS.slice(1).map((link) => (
                <li key={link.href} className="list-items">
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="logo-site">
            <Link href="/">
              <img src="/logo/Vector.png" alt="تک شاپ" />
              <span>تک شاپ</span>
            </Link>
          </div>

          <nav className="nav-bar__links-container" aria-label="منوی اصلی">
            <ul className="nav-bar__links">
              <li>
                <Link href="/">صفحه اصلی</Link>
              </li>

              <li id="category_items">
                <Link href="/products">
                  دسته بندی کالاها
                  <FiChevronDown aria-hidden="true" />
                </Link>

                <div className="menu-container">
                  <ul className="menu-categories">
                    {categories.map((item) => {
                      const IconComponent = IconMap[item.icon];

                      return (
                        <li
                          key={item._id}
                          onMouseEnter={() => setIsShowMegaMenu(item.title)}
                          className={
                            activeMenu?.title === item.title ? "active" : ""
                          }
                        >
                          {IconComponent ? <IconComponent /> : null}
                          <Link href={`/categories/${item.slug}`}>
                            {item.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mega-content-wrapper">
                    {activeMenu && (
                      <>
                        <MegaSection
                          title="دسته بندی بر اساس برند"
                          items={brandList}
                        />
                        <MegaSection
                          title="دسته بندی بر اساس قیمت"
                          items={priceList}
                        />
                        <MegaSection
                          title="دسته بندی بر اساس عملکرد"
                          items={performanceList}
                        />
                      </>
                    )}
                  </div>
                </div>
              </li>

              {NAV_LINKS.slice(1).map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-bar__icons-container">
            <button
              type="button"
              className="search-icon navbar-icon-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="جستجو"
            >
              <FiSearch aria-hidden="true" />
            </button>

            <Search
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
            />

            <button
              type="button"
              onClick={toggleTheme}
              className="change-them navbar-icon-btn"
              aria-label="تغییر تم"
            >
              {theme === "light" ? (
                <FiMoon aria-hidden="true" />
              ) : (
                <FiSun aria-hidden="true" />
              )}
            </button>

            <div className="register-btn-wrapper">
              {user ? (
                userInfo?.role === "ADMIN" ? (
                  <div className="admin-switch">
                    <Link
                      className="admin-pill admin-pill--admin"
                      href="/p-admin"
                    >
                      <span className="admin-pill__text">پنل ادمین</span>
                    </Link>
                    <Link
                      className="admin-pill admin-pill--user"
                      href="/p-user"
                    >
                      <span className="admin-pill__text">پنل کاربر</span>
                    </Link>
                  </div>
                ) : userInfo?.profileImage ? (
                  <Link
                    href="/p-user"
                    className="user-icon"
                    aria-label="پنل کاربر"
                  >
                    <img src={userInfo.profileImage} alt="" />
                  </Link>
                ) : (
                  <Link
                    href="/p-user"
                    className="user-icon navbar-icon-btn"
                    aria-label="پنل کاربر"
                  >
                    <FiUser aria-hidden="true" />
                  </Link>
                )
              ) : (
                <Link className="user-profile" href="/login-register">
                  <span>ثبت نام / ورود</span>
                </Link>
              )}
            </div>

            <Link
              className="cart navbar-icon-btn"
              href="/cart"
              aria-label="سبد خرید"
            >
              <span className="cart-icon-wrapper">
                <FiShoppingCart aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function MegaSection({ title, items }) {
  if (!items?.length) return null;

  return (
    <div className="mega-section">
      <h4>{title}</h4>
      <ul>
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Navbar;
