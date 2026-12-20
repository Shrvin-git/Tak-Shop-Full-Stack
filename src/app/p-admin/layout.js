import Sidebar from "@/components/modules/admin-panel/Sidebar";
import Topbar from "@/components/modules/admin-panel/Topbar";
import { SidebarProvider } from "@/context/SidebarContext";
import styles from "@/styles/p-admin/AdminPanelLayout.module.css";

function AdminPanelLayout({ children }) {
  return (
    <div className={styles.main}>
      <SidebarProvider>
        <div className={styles["dashboard-wrapper"]}>
          <Topbar />
          <div className={styles["main-dashboard"]}>
            <Sidebar />
            <div className={styles["dashboard-content"]}>{children}</div>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}

export default AdminPanelLayout;
