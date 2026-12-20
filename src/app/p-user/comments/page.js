"use client";

import CommentCard from "@/components/modules/user-panel/CommentCard";
import UserPanelHeader from "@/components/modules/user-panel/UserPanelHeader";
import styles from "@/styles/p-user/Comment.module.css";
import { useEffect, useState } from "react";

function Page() {
  const [user, setUser] = useState(null);
  const [userComments, setUserComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const userAuth = async () => {
      try {
        const res = await fetch("/api/auth/me");

        if (!res.ok) {
          throw new Error("خطا در دریافت اطلاعات کاربر");
        }

        const data = await res.json();
        setUser(data.user || null);
      } catch (error) {
        console.error(error);
        setError(true);
        setLoading(false);
      }
    };

    userAuth();
  }, []);

  useEffect(() => {
    if (!user?._id) return;

    const loadUserComments = async () => {
      setLoading(true);
      setError(false);

      try {
        const res = await fetch(`/api/comment/${user._id}`);

        if (!res.ok) {
          throw new Error("خطا در دریافت کامنت‌ها");
        }

        const data = await res.json();
        setUserComments(data.comments || []);
      } catch (error) {
        console.error(error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadUserComments();
  }, [user?._id]);

  return (
    <section className={styles["comments-page"]}>
      <UserPanelHeader
        title="کامنت‌های شما"
        desc="در این بخش می‌توانید نظراتی که برای محصولات ثبت کرده‌اید را مشاهده کنید."
      />

      <div className={styles["comments-content"]}>
        {loading ? (
          <div className={styles["comments-state"]}>
            <span className={styles["loading-spinner"]} />
            <span>در حال دریافت کامنت‌ها...</span>
          </div>
        ) : error ? (
          <div className={styles["comments-state"]}>
            <div className={styles["state-icon"]}>
              
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 8v4m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3>دریافت اطلاعات با مشکل مواجه شد</h3>
            <p>لطفاً صفحه را مجدداً بارگذاری کنید.</p>
          </div>
        ) : userComments.length > 0 ? (
          <div className={styles["comments-list"]}>
            <CommentCard comments={userComments} user={user} />
          </div>
        ) : (
          <div className={styles["comments-empty"]}>
            <h3>هنوز نظری ثبت نکرده‌اید</h3>
            <p>
              نظرات شما درباره محصولات خریداری‌شده در این قسمت نمایش داده
              می‌شوند.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Page;
