"use client";

import Link from "next/link";
import styles from "./Sidebar.module.css";
import { showSwal } from "@/utils/helper";
import { useContext, useEffect, useState } from "react";
import { ProfileImageContext } from "@/context/ProfileImageContext";
import { usePathname, useRouter } from "next/navigation";
import {
  FiUser,
  FiBell,
  FiHeart,
  FiMessageCircle,
  FiPackage,
  FiGift,
  FiLogOut,
  FiCamera,
  FiX,
} from "react-icons/fi";
import { IoTicketOutline } from "react-icons/io5";
import { useUserSidebar } from "@/context/UserSidebarContext";

function SideBar() {
  const { setSelectedImage } = useContext(ProfileImageContext);
  const { isOpen, setIsOpen } = useUserSidebar();
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetchUserInfo = async () => {
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      setUser(data.user);
    };

    fetchUserInfo();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setSelectedImage(file);
    }
  };

  const logOut = () => {
    setIsOpen(!isOpen)
    showSwal(
      "خروج از حساب",
      "مطمعنی میخوای ازحساب کاربریت خارج بشی",
      "warning",
      "آره",
      async () => {
        const res = await fetch("/api/auth/signout", { method: "POST" });

        if (res.status === 201) {
          showSwal("موفق", "با موفقیت خارج شدید.", "success", "باشه");
          router.push("/login-register");
        } else {
          const data = await res.json();
          showSwal("خطا", data.message || "مشکلی پیش اومد.", "error");
        }
      },
      "لغو",
      () => {
        null;
      },
    );
  };

  const menuItems = [
    {
      title: "اطلاعات فردی",
      href: "/p-user",
      icon: <FiUser />,
    },
    {
      title: "پیغام‌ها",
      href: "/p-user/notifications",
      icon: <FiBell />,
    },
    {
      title: "کالاهای محبوب",
      href: "/p-user/wishlists",
      icon: <FiHeart />,
    },
    {
      title: "کامنت‌ها",
      href: "/p-user/comments",
      icon: <FiMessageCircle />,
    },
    {
      title: "سفارش‌ها",
      href: "/p-user/orders",
      icon: <FiPackage />,
    },
    {
      title: "تیکت‌ها",
      href: "/p-user/tickets",
      icon: <IoTicketOutline />,
    },
    {
      title: "کارت‌های هدیه",
      href: "/p-user/gift-cards",
      icon: <FiGift />,
    },
  ];

  if (!user) return null;

  return (
    <>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${styles["profile-sidebar"]} ${isOpen ? styles["sidebar-open"] : ""}`}
      >
        <div className={styles["profile-card"]}>
          <div className={styles["avatar-wrapper"]}>
            <div className={styles["profile-avatar"]}>
              <img src={user?.profileImage} alt="تصویر پروفایل" />
            </div>

            <input
              type="file"
              id="profile-image"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />

            <label
              htmlFor="profile-image"
              className={styles["change-profile"]}
              aria-label="تغییر تصویر پروفایل"
            >
              <FiCamera />
            </label>
          </div>

          <span
            className={styles.sidebarCloseBtn}
            onClick={() => setIsOpen(!isOpen)}
          >
            <FiX />
          </span>
        </div>

        <nav className={styles["profile-sidebar-nav"]}>
          <div className={styles["profile-sidebar-items"]}>
            {menuItems.map((item) => {
              const isActive =
                item.href === "/p-user"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  onClick={() => setIsOpen(false)}
                  key={item.href}
                  href={item.href}
                  className={`${styles["profile-sidebar-item"]} ${
                    isActive ? styles["item-active"] : ""
                  }`}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        <button type="button" onClick={logOut} className={styles["logout-btn"]}>
          <FiLogOut />
          <span>خروج از حساب کاربری</span>
        </button>
      </aside>
    </>
  );
}

export default SideBar;
