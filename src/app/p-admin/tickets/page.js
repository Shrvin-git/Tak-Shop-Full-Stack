"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Pagination from "@/components/shared/Pagination";
import Box from "@/components/templates/admin-panel/tickets/Box";
import Table from "@/components/templates/admin-panel/tickets/Table";
import TicketDetails from "@/components/templates/admin-panel/tickets/TicketDetails";
import styles from "@/styles/p-admin/tickets.module.css";
import { FiList, FiAlertCircle, FiCheckCircle, FiLock } from "react-icons/fi";
import { showSwal } from "@/utils/helper";

function Page() {
  const [isTicketDetailsOpen, setIsTicketDetailsOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 10;
  const lastIndex = currentPage * pageSize;
  const firstIndex = lastIndex - pageSize;

  const refreshTickets = useCallback(async () => {
    try {
      const res = await fetch("/api/ticket");

      if (!res.ok) {
        throw new Error("خطا در دریافت تیکت‌ها");
      }

      const data = await res.json();
      setTickets(Array.isArray(data) ? data : data.tickets || []);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }
  }, []);

  useEffect(() => {
    refreshTickets();
  }, [refreshTickets]);

  const handleOpenTicketDetails = (ticket) => {
    setSelectedTicket(ticket);
    setIsTicketDetailsOpen(true);
  };

  const handleCloseTicketDetails = () => {
    setIsTicketDetailsOpen(false);
    setSelectedTicket(null);
  };

  const filteredTickets = useMemo(() => {
    switch (filter) {
      case "pending":
        return tickets.filter((ticket) => ticket.status === "pending");

      case "answered":
        return tickets.filter((ticket) => ticket.status === "answered");

      case "closed":
        return tickets.filter((ticket) => ticket.status === "closed");

      default:
        return tickets;
    }
  }, [filter, tickets]);

  const stats = useMemo(
    () => ({
      total: tickets.length,
      pending: tickets.filter((ticket) => ticket.status === "pending").length,
      answered: tickets.filter((ticket) => ticket.status === "answered").length,
      closed: tickets.filter((ticket) => ticket.status === "closed").length,
    }),
    [tickets],
  );

  const paginatedTickets = filteredTickets.slice(firstIndex, lastIndex);

  const handleDeleteTicket = async (id) => {
    showSwal(
      "هشدار",
      "آیا از حذف این تیکت اطمینان دارید؟",
      "warning",
      "آره",
      async () => {
        try {
          const res = await fetch(`/api/ticket/${id}`, {
            method: "DELETE",
          });

          if (res.status === 200) {
            showSwal(
              "موفق",
              "تیکت با موفقیت حذف شد.",
              "success",
              "مرسی",
              async () => {
                await refreshTickets();
              },
            );
          } else {
            const data = await res.json();
            showSwal("خطا", data.message || "مشکلی پیش آمد.", "error");
          }
        } catch (error) {
          showSwal(
            "خطای شبکه",
            "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.",
            "error",
          );
        }
      },
      "لغو",
      () => {},
    );
  };

  return (
    <div className={styles["admin-page"]}>
      <div className={styles["admin-page__content"]}>
        <div className={styles["main-info"]}>
          <Box
            title="کل تیکت‌ها"
            icon={<FiList />}
            value={stats.total}
            valueLabel="تیکت"
          />

          <Box
            title="در انتظار پاسخ"
            icon={<FiAlertCircle />}
            value={stats.pending}
            valueLabel="تیکت"
          />

          <Box
            title="پاسخ داده شده"
            icon={<FiCheckCircle />}
            value={stats.answered}
            valueLabel="تیکت"
          />

          <Box
            title="تیکت‌های بسته"
            icon={<FiLock />}
            value={stats.closed}
            valueLabel="تیکت"
          />
        </div>

        <section className={styles["product-table"]}>
          <div className={styles["product-table__header"]}>
            <div className={styles["product-table__heading"]}>
              <span className={styles["product-table__eyebrow"]}>
                پشتیبانی و ارتباط با کاربران
              </span>

              <h2 className={styles["product-table-header"]}>مدیریت تیکت‌ها</h2>
            </div>

             <div className={styles["filter-bar"]}>
            <div className={styles["filter-bar__icon"]}>
              <img src="/icons/icon30.svg" alt="" />
              <label htmlFor="ticket-status-filter">فیلتر بر اساس وضعیت</label>
            </div>

            <div className={styles["filter-bar__item"]}>
              <select
                id="ticket-status-filter"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="all">همه تیکت‌ها</option>
                <option value="pending">در انتظار پاسخ</option>
                <option value="answered">پاسخ داده شده</option>
                <option value="closed">بسته شده</option>
              </select>
            </div>
          </div>
          </div>

       

          <div className={styles["table-products-information"]}>
            <Table
              firstIndex={firstIndex}
              tickets={paginatedTickets}
              onDeleteTicket={handleDeleteTicket}
              onOpenTicketDetails={handleOpenTicketDetails}
            />
          </div>

          {filteredTickets.length > pageSize && (
            <div className={styles.pagination_wrapper}>
              <Pagination
                totalItems={filteredTickets}
                pageSize={pageSize}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </div>
          )}
        </section>
      </div>

      {isTicketDetailsOpen && selectedTicket && (
        <div
          className={styles.modal_overlay}
          onClick={handleCloseTicketDetails}
        >
          <div
            className={styles.modal_content}
            role="dialog"
            aria-modal="true"
            aria-label="جزئیات تیکت"
            onClick={(e) => e.stopPropagation()}
          >
            <TicketDetails
              ticketId={selectedTicket._id}
              setIsPageActive={handleCloseTicketDetails}
              refreshTickets={refreshTickets}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Page;
