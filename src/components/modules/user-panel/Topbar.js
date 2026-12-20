"use client";

import Link from "next/link";
import styles from "./Topbar.module.css";
import { useTheme } from "@/providers/ThemeProvider";
import { FiBell, FiMenu, FiSearch } from "react-icons/fi";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useUserSidebar } from "@/context/UserSidebarContext";

function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const { isOpen, setIsOpen } = useUserSidebar();

  return (
    <header className={styles["dashboard-nav"]}>
      <div className={styles.topbarRight}>
        <span onClick={()=>setIsOpen(!isOpen)} className={styles.openSidebarMenu}>
          <FiMenu />
        </span>

        <Link className={styles.link} href="/">
          <img src="/logo/Vector.png" alt="Tak Shop Logo" />
          <span>تک شاپ</span>
        </Link>
      </div>

      <div className={styles["dashboard-nav-left"]}>

        {/* <button
          type="button"
          className={styles["action-btn"]}
          aria-label="جستجو"
        >
          <FiSearch />
        </button> */}

        <button
          type="button"
          onClick={toggleTheme}
          className={styles["theme-btn"]}
          aria-label={
            theme === "light" ? "فعال کردن تم تاریک" : "فعال کردن تم روشن"
          }
        >
          {theme === "light" ? <MdDarkMode /> : <MdLightMode />}
        </button>
      </div>
    </header>
  );
}

export default Topbar;
