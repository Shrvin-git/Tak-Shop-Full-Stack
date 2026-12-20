
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  FiArrowRight,
  FiClock,
  FiFolder,
  FiHash,
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";
import styles from "./TicketDetails.module.css";

const statusInfo = {
  open: { title: "باز", className: "open" },
  closed: { title: "بسته شده", className: "closed" },
  answered: { title: "پاسخ داده شده", className: "answered" },
  pending: { title: "در انتظار پاسخ", className: "pending" },
};

function formatDate(dateString, withTime = false) {
  if (!dateString) return "نامشخص";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "نامشخص";

  return withTime
    ? date.toLocaleString("fa-IR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : date.toLocaleDateString("fa-IR");
}

export default function TicketDetails({ setIsPageActive, ticketId }) {
  const [ticket, setTicket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [replyBody, setReplyBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchTicketData = useCallback(async () => {
    if (!ticketId) {
      setTicket(null);
      setMessages([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [ticketRes, messagesRes] = await Promise.all([
        fetch(`/api/ticket/${ticketId}`, { cache: "no-store" }),
        fetch(`/api/ticket/${ticketId}/messages`, { cache: "no-store" }),
      ]);

      const [ticketData, messagesData] = await Promise.all([
        ticketRes.json(),
        messagesRes.json(),
      ]);

      if (!ticketRes.ok) {
        throw new Error(
          ticketData?.message || "دریافت اطلاعات تیکت ناموفق بود.",
        );
      }

      if (!messagesRes.ok) {
        throw new Error(
          messagesData?.message || "دریافت پیام‌ها ناموفق بود.",
        );
      }

      setTicket(ticketData?.ticket ?? ticketData ?? null);
      setMessages(
        Array.isArray(messagesData?.messages) ? messagesData.messages : [],
      );
    } catch (err) {
      setTicket(null);
      setMessages([]);
      setError(err.message || "دریافت اطلاعات تیکت با خطا مواجه شد.");
    } finally {
      setLoading(false);
    }
  }, [ticketId]);

  useEffect(() => {
    fetchTicketData();
  }, [fetchTicketData]);

  const handleSubmitReply = async (event) => {
    event.preventDefault();

    const trimmedBody = replyBody.trim();

    if (
      !trimmedBody ||
      !ticketId ||
      submitting ||
      ticket?.status === "closed"
    ) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch(`/api/ticket/${ticketId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ body: trimmedBody }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "ارسال پاسخ ناموفق بود.");
      }

      setReplyBody("");
      await fetchTicketData();
    } catch (err) {
      setError(err.message || "ارسال پاسخ با خطا مواجه شد.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className={styles["ticket-state"]}>
        <span className={styles["loading-spinner"]} />
        <p>در حال دریافت اطلاعات تیکت...</p>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className={styles["ticket-state"]}>
        <p>{error || "تیکتی یافت نشد."}</p>
        <button
          type="button"
          onClick={() => setIsPageActive(1)}
          className={styles["back-btn"]}
        >
          <FiArrowRight />
          بازگشت به تیکت‌ها
        </button>
      </div>
    );
  }

  const status = statusInfo[ticket.status] || {
    title: "نامشخص",
    className: "pending",
  };

  const isClosed = ticket.status === "closed";

  return (
    <section className={styles["ticket-details"]}>
      <header className={styles["ticket-header"]}>
        <div className={styles["ticket-header-content"]}>
          <span className={styles["ticket-eyebrow"]}>مرکز پشتیبانی</span>

          <h2 className={styles["ticket-title"]}>
            {ticket.title || "بدون عنوان"}
          </h2>

          <span className={`${styles.status} ${styles[status.className]}`}>
            {status.title}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPageActive(1)}
          className={styles["back-btn"]}
        >
          بازگشت
          <FiArrowRight />
        </button>
      </header>

      <div className={styles["ticket-info"]}>
        <div className={styles["ticket-info-item"]}>
          <FiHash />
          <span>شناسه:</span>
          <strong title={ticket._id}>
            {ticket._id?.slice(-8) || "—"}
          </strong>
        </div>

        <div className={styles["ticket-info-item"]}>
          <FiFolder />
          <span>دپارتمان:</span>
          <strong>{ticket.department?.title || "نامشخص"}</strong>
        </div>

        <div className={styles["ticket-info-item"]}>
          <FiClock />
          <span>تاریخ ثبت:</span>
          <strong>{formatDate(ticket.createdAt)}</strong>
        </div>
      </div>

      {error && (
        <div className={styles["ticket-error"]} role="alert">
          {error}
        </div>
      )}

      <div className={styles["conversation"]}>
        <div className={styles["messages-list"]}>
          {messages.length > 0 ? (
            messages.map((msg) => {
              const isUserMessage = msg.senderType === "user";

              return (
                <div
                  key={msg._id}
                  className={`${styles["message-row"]} ${
                    isUserMessage
                      ? styles["user-row"]
                      : styles["support-row"]
                  }`}
                >
                  <div
                    className={`${styles["message-bubble"]} ${
                      isUserMessage
                        ? styles["user-bubble"]
                        : styles["support-bubble"]
                    }`}
                  >
                    <div className={styles["message-header"]}>
                      <strong>
                        {isUserMessage ? "شما" : "پشتیبانی"}
                      </strong>

                      <time dateTime={msg.createdAt || undefined}>
                        {formatDate(msg.createdAt, true)}
                      </time>
                    </div>

                    <p className={styles["message-text"]}>{msg.body}</p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className={styles["conversation-empty"]}>
              <FiMessageSquare />
              <p>هنوز پیامی برای این تیکت ثبت نشده است.</p>
            </div>
          )}
        </div>

        {isClosed ? (
          <div className={styles["closed-notice"]}>
            این تیکت بسته شده و امکان ارسال پیام جدید وجود ندارد.
          </div>
        ) : (
          <form className={styles["reply-form"]} onSubmit={handleSubmitReply}>
            <div className={styles["reply-heading"]}>
              <h3>ارسال پاسخ جدید</h3>
              <span>پیام شما برای تیم پشتیبانی ارسال خواهد شد.</span>
            </div>

            <textarea
              id="ticket-reply"
              className={styles.textarea}
              value={replyBody}
              onChange={(event) => setReplyBody(event.target.value)}
              placeholder="پیام خود را بنویسید..."
              disabled={submitting}
              rows={4}
              maxLength={3000}
            />

            <div className={styles["reply-footer"]}>
              <span>
                {replyBody.length.toLocaleString("fa-IR")} از ۳۰۰۰
              </span>

              <button
                type="submit"
                className={styles["send-btn"]}
                disabled={submitting || !replyBody.trim()}
              >
                <FiSend />
                {submitting ? "در حال ارسال..." : "ارسال پاسخ"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
