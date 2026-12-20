"use client";

import Link from "next/link";
import { FiArrowLeft, FiCalendar, FiClock } from "react-icons/fi";
import styles from "./BlogBox.module.css";

const ARTICLE_TYPES = {
  news: "اخبار",
  review: "بررسی",
  suggestion: "پیشنهاد",
  guide: "راهنما",
  comparison: "مقایسه",
  tutorial: "آموزش",
  analysis: "تحلیل",
};

export default function BlogBox({ article }) {
  if (!article?._id) return null;

  const typeLabel = ARTICLE_TYPES[article.type] || "مقاله";
  const coverSrc = article.coverImage || "/images/most-visited/most-visited2.jpg";
  const summary = article.excerpt || article.summary || article.description;

  return (
    <article className={styles.card}>
      <Link
        href={`/blog/${article._id}`}
        className={styles.coverLink}
        aria-label={`مطالعه مقاله ${article.title ?? ""}`}
        tabIndex={-1}
      >
        <div className={styles.cover}>
          <img
            src={coverSrc}
            alt={article.title || "تصویر مقاله"}
            loading="lazy"
          />
          <span className={styles.coverShade} aria-hidden="true" />
          <span className={styles.categoryBadge}>{typeLabel}</span>
          {/* <span className={styles.coverArrow} aria-hidden="true">
            <FiArrowLeft />
          </span> */}
        </div>
      </Link>

      <div className={styles.content}>
        <div className={styles.metaTop}>
          <span className={styles.date}>
            <FiCalendar aria-hidden="true" />
            <span>{article.publishedAt || "۲ تیر ماه ۱۴۰۴"}</span>
          </span>
          {article.readingTime ? (
            <span className={styles.readingTime}>
              <FiClock aria-hidden="true" />
              <span>{article.readingTime} دقیقه </span>
            </span>
          ) : null}
        </div>

        <Link href={`/blog/${article._id}`} className={styles.titleLink}>
          <h3 className={styles.title}>{article.title || "بدون عنوان"}</h3>
        </Link>

        {summary ? <p className={styles.summary}>{summary}</p> : null}

        <Link href={`/blog/${article._id}`} className={styles.readMore}>
          <span>ادامه مطلب</span>
          <FiArrowLeft aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
