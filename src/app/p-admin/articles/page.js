
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import styles from "@/styles/p-admin/Article.module.css";
import { showSwal } from "@/utils/helper";

const Editor = dynamic(
  () => import("@/components/templates/admin-panel/article/Editor"),
  {
    ssr: false,
    loading: () => (
      <div className={styles["editor-loading"]}>
        <span className={styles["loading-spinner"]} />
        <span>در حال بارگذاری ویرایشگر...</span>
      </div>
    ),
  },
);

export default function AddArticlePage() {
  const [title, setTitle] = useState("");
  const [articleData, setArticleData] = useState({ blocks: [] });
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveArticle = async () => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      showSwal(
        "عنوان مقاله الزامی است",
        "لطفاً ابتدا عنوان مقاله را وارد کنید.",
        "warning",
      );
      return;
    }

    if (isSaving) return;

    const payload = {
      title: trimmedTitle,
      content: articleData,
    };

    try {
      setIsSaving(true);

      const response = await fetch("/api/article", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        showSwal(
          "انتشار موفق",
          "مقاله با موفقیت ذخیره شد.",
          "success",
          "متوجه شدم",
          () => {
            setTitle("");
            setArticleData({ blocks: [] });
          },
        );
      } else {
        showSwal(
          "خطا در انتشار مقاله",
          data.message || "ذخیره مقاله با مشکل مواجه شد.",
          "error",
        );
      }
    } catch (error) {
      console.error("Error saving article:", error);

      showSwal(
        "خطای ارتباط با سرور",
        "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.",
        "error",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className={styles["admin-page"]}>
      <div className={styles["admin-page__content"]}>
        <div className={styles["article-create"]}>
          <div className={styles["article-heading"]}>
            <h1 className={styles.title}>افزودن مقاله جدید</h1>
            <p className={styles["article-subtitle"]}>
              عنوان و محتوای مقاله را وارد کنید و پس از تکمیل، آن را منتشر کنید.
            </p>
          </div>

          <div className={styles["article-form"]}>
            <section className={styles["form-section"]}>
              <div className={styles["section-heading"]}>
                <div>
                  <h2 className={styles["section-title"]}>اطلاعات مقاله</h2>
                  <p className={styles["section-description"]}>
                    عنوان اصلی مقاله را مشخص کنید.
                  </p>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="article-title">
                  عنوان مقاله
                </label>

                <input
                  id="article-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={styles.input}
                  placeholder="عنوان مقاله را اینجا بنویسید..."
                  maxLength={200}
                />
              </div>
            </section>

            <section className={styles["form-section"]}>
              <div className={styles["section-heading"]}>
                <div>
                  <h2 className={styles["section-title"]}>محتوای مقاله</h2>
                  <p className={styles["section-description"]}>
                    متن و بخش‌های مختلف مقاله را در ویرایشگر آماده کنید.
                  </p>
                </div>
              </div>

              <div className={styles.editorContainer}>
                <Editor
                  data={articleData}
                  onChange={(data) => setArticleData(data)}
                />
              </div>
            </section>

            <div className={styles.buttonContainer}>
              <button
                type="button"
                onClick={handleSaveArticle}
                className={styles.saveButton}
                disabled={isSaving}
              >
                {isSaving ? "در حال انتشار..." : "انتشار مقاله"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
