"use client";

import { FiMenu, FiBell, FiSearch, FiMoon, FiSun } from "react-icons/fi";
import styles from "./Topbar.module.css";
import { useTheme } from "@/providers/ThemeProvider";
import { useSidebar } from "@/context/SidebarContext";

function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <header className={styles["dashboard-nav"]}>
      <div className={styles.hamburger}>
        <button
          type="button"
          className={styles.hamburgerButton}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="باز و بسته کردن منو"
          aria-expanded={isOpen}
        >
          <FiMenu />
        </button>
        <h1>داشبورد</h1>
      </div>

      <div className={styles["dashboard-nav-left"]}>
        <button
          type="button"
          className={styles["notif-btn"]}
          aria-label="اعلان‌ها"
        >
          <FiBell />
        </button>
        <button
          type="button"
          className={styles["search-btn"]}
          aria-label="جستجو"
        >
          <FiSearch />
        </button>
        <button
          type="button"
          className={styles["change-them"]}
          onClick={toggleTheme}
          aria-label="تغییر تم"
        >
          {theme === "light" ? <FiMoon /> : <FiSun />}
        </button>
      </div>
    </header>
  );
}

export default Topbar;
