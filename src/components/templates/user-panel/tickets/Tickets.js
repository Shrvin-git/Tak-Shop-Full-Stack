"use client";

import {
  FiEye,
  FiPlus,
  FiFolder,
  FiClock,
  FiHash,
  FiMessageSquare,
} from "react-icons/fi";
import styles from "./ticket.module.css";

const statusInfo = {
  open: { title: "باز", className: "open" },
  closed: { title: "بسته شده", className: "closed" },
  answered: { title: "پاسخ داده شده", className: "answered" },
  pending: { title: "در انتظار پاسخ", className: "pending" },
};

function formatDate(date) {
  if (!date) return "نامشخص";

  const parsedDate = new Date(date);

  return Number.isNaN(parsedDate.getTime())
    ? "نامشخص"
    : parsedDate.toLocaleDateString("fa-IR");
}

export default function Tickets({
  tickets = [],
  setIsPageActive,
  setSelectedTicketId,
}) {
  const ticketList = Array.isArray(tickets) ? tickets : [];

  function handleNewTicket() {
    setIsPageActive?.(2);
  }

  function handleViewTicket(ticketId) {
    if (!ticketId) return;

    setSelectedTicketId?.(ticketId);
    setIsPageActive?.(3);
  }

  return (
    <section className={styles["tickets-page"]}>
      <header className={styles["tickets-header"]}>
        <div className={styles["tickets-heading"]}>
          <h2>تیکت‌های پشتیبانی</h2>
          <p>پیگیری درخواست‌ها و گفت‌وگوهای شما با تیم پشتیبانی</p>
        </div>

        <button
          type="button"
          onClick={handleNewTicket}
          className={styles["new-ticket-btn"]}
        >
          <FiPlus />
          <span>ثبت تیکت جدید</span>
        </button>
      </header>

      {ticketList.length > 0 ? (
        <div className={styles["tickets-wrapper"]}>
          {ticketList.map((ticket, index) => {
            const status = statusInfo[ticket?.status] || {
              title: "نامشخص",
              className: "pending",
            };

            const ticketId = ticket?._id;
            const ticketKey = ticketId || `ticket-${index}`;

            return (
              <article className={styles["ticket-card"]} key={ticketKey}>
                <div className={styles["ticket-card-main"]}>
                  <div className={styles["ticket-card-heading"]}>
                    <div className={styles["ticket-title"]}>
                      <span className={styles["ticket-icon"]}>
                        <FiMessageSquare />
                      </span>

                      <h3>{ticket?.title || "بدون عنوان"}</h3>
                    </div>

                    <span
                      className={`${styles.status} ${styles[status.className]}`}
                    >
                      {status.title}
                    </span>
                  </div>

                  <div className={styles["ticket-meta"]}>
                    <div className={styles["ticket-meta-item"]}>
                      <FiHash />
                      <span>شناسه</span>
                      <strong title={ticketId || undefined}>
                        {ticketId?.slice(-8) || "—"}
                      </strong>
                    </div>

                    <div className={styles["ticket-meta-item"]}>
                      <FiFolder />
                      <span>دپارتمان</span>
                      <strong>
                        {ticket?.department?.title || "نامشخص"}
                      </strong>
                    </div>

                    <div className={styles["ticket-meta-item"]}>
                      <FiClock />
                      <span>تاریخ ثبت</span>
                      <strong>{formatDate(ticket?.createdAt)}</strong>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewTicket(ticketId)}
                  className={styles["details-btn"]}
                  disabled={!ticketId}
                >
                  <span>مشاهده گفتگو</span>
                  <FiEye />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles["tickets-empty"]}>
          <span className={styles["tickets-empty-icon"]}>
            <FiMessageSquare />
          </span>

          <h3>هنوز تیکتی ثبت نکرده‌اید</h3>

          <p>
            اگر به راهنمایی نیاز دارید، می‌توانید درخواست خود را برای تیم
            پشتیبانی ارسال کنید.
          </p>

          <button
            type="button"
            onClick={handleNewTicket}
            className={styles["new-ticket-btn"]}
          >
            <FiPlus />
            <span>ثبت اولین تیکت</span>
          </button>
        </div>
      )}
    </section>
  );
}