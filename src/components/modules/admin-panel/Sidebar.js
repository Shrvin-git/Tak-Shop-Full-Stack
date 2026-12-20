"use client";

import Link from "next/link";
import styles from "./Sidebar.module.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FiHome,
  FiPackage,
  FiShoppingCart,
  FiUsers,
  FiMessageSquare,
  FiLayers,
  FiFileText,
  FiLifeBuoy,
  FiLogOut,
  FiX,
} from "react-icons/fi";
import { showSwal } from "@/utils/helper";
import { useSidebar } from "@/context/SidebarContext";

function Sidebar() {
  const [user, setUser] = useState(null);
  const { isOpen, setIsOpen } = useSidebar();
  const router = useRouter();

  useEffect(() => {
    const userAuth = async () => {
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      setUser(data.user);
    };

    userAuth();
  }, []);

  const logOut = () => {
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

  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const lastSegment = segments[segments.length - 1];

  const navItems = [
    {
      href: "/p-admin",
      label: "داشبورد",
      icon: FiHome,
      active: pathname === "/p-admin",
      dataSec: "dashboard",
    },
    {
      href: "/p-admin/products",
      label: "مدیریت محصولات",
      icon: FiPackage,
      active: lastSegment === "products",
      dataSec: "products",
    },
    {
      href: "/p-admin/orders",
      label: "سفارش ها",
      icon: FiShoppingCart,
      active: lastSegment === "orders",
    },
    {
      href: "/p-admin/users",
      label: "کاربران",
      icon: FiUsers,
      active: lastSegment === "users",
      dataSec: "users",
    },
    {
      href: "/p-admin/comments",
      label: "نظرات کاربران",
      icon: FiMessageSquare,
      active: lastSegment === "comments",
      dataSec: "comments",
    },
    {
      href: "/p-admin/categories",
      label: "دسته بندی محصولات",
      icon: FiLayers,
      active: lastSegment === "categories",
    },
    {
      href: "/p-admin/articles",
      label: "مقالات",
      icon: FiFileText,
      active: lastSegment === "articles",
    },
    {
      href: "/p-admin/tickets",
      label: "تیکت ها",
      icon: FiLifeBuoy,
      active: lastSegment === "tickets",
    },
  ];

  return (
    <>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`${styles["sidebar"]} ${isOpen ? styles["sidebar-open"] : ""}`}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className={styles.closeMenuHamburger}
          aria-label="بستن منو"
        >
          <FiX />
        </button>

        <div className={styles["sidebar-top"]}>
          <Link href={"/"} className={styles["website_logo"]}>
            <div>
              <svg
                width="20"
                height="24"
                viewBox="0 0 20 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_2058_25521)">
                  <path
                    d="M14.2362 3.55569L15.4652 4.7768L17.2928 4.91304C17.3754 4.91998 17.4754 4.9831 17.491 5.09727L19.9696 21.8635L13.2703 23.3128L14.2362 3.55569ZM12.6438 23.3234L0.00415039 20.9552L1.72885 7.65061C1.81223 7.05215 1.83231 7.03211 2.46739 6.83293L4.51676 6.19732C4.9555 4.337 6.35438 0.676575 9.28255 0.676575C9.66502 0.676575 10.1079 0.881944 10.4654 1.3547C11.8054 1.29229 12.543 2.42193 12.9479 3.58687L13.6188 3.37978L12.6438 23.3234ZM10.0722 2.28547C9.35805 2.59191 8.54131 3.4041 8.10558 5.08581L10.3685 4.38504C10.3768 3.39681 10.2522 2.73673 10.0722 2.28547ZM5.4198 5.91751L7.2085 5.36354C7.63331 3.14256 8.63919 2.0303 9.57762 1.58873C9.4558 1.50482 9.32846 1.46196 9.20209 1.46196C7.09885 1.46196 5.91732 4.22346 5.4198 5.91751ZM10.5715 8.78981C10.5715 8.78981 9.98677 8.45072 8.80298 8.45072C5.73093 8.45072 4.20903 10.5027 4.20903 12.623C4.20903 15.1422 6.72261 15.2106 6.72261 16.7438C6.72261 17.1145 6.46049 17.6217 5.8163 17.6217C4.83027 17.6217 3.66184 16.6185 3.66184 16.6185L3.06678 18.585C3.06678 18.585 4.20346 19.9685 6.4263 19.9685C8.2787 19.9685 9.65251 18.5737 9.65251 16.4078C9.65251 13.6547 6.58863 13.2044 6.58863 12.029C6.58863 11.8136 6.65719 10.9587 8.01932 10.9587C8.94846 10.9587 9.70647 11.3633 9.70647 11.3633L10.5715 8.78981ZM11.1365 4.14729L12.2322 3.80825C11.9546 2.9601 11.5232 2.22324 10.8756 2.1419C11.0746 2.7155 11.1452 3.39787 11.1365 4.14729Z"
                    fill="#831FC1"
                  ></path>
                </g>
                <defs>
                  <clipPath id={styles["clip0_2058_25521"]}>
                    <rect
                      width="20"
                      height="22.6468"
                      fill="white"
                      transform="translate(0 0.676575)"
                    ></rect>
                  </clipPath>
                </defs>
              </svg>
            </div>
            تک شاپ
          </Link>

          <div className={styles["admin-profile"]}>
            <img src={user?.profileImage} alt="" />
            <span className={styles["admin-name"]}>
              {user?.firstName} {user?.lastName}
            </span>
          </div>
        </div>

        <div className={styles["sidebar-bottom"]}>
          <div className={styles["dashboard-elem-container"]}>
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-sec={item.dataSec}
                  onClick={() => setIsOpen(false)}
                  className={`${styles["dashboard-elem"]} ${
                    item.active ? styles["sidebar-active"] : ""
                  }`}
                >
                  <div className={styles["dashboard-elem-icon"]}>
                    <Icon />
                  </div>
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <button
              type="button"
              onClick={logOut}
              className={`${styles["dashboard-elem"]} ${styles["log-out-admin"]}`}
            >
              <div className={styles["dashboard-elem-icon"]}>
                <FiLogOut />
              </div>
              <span>خروج</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
