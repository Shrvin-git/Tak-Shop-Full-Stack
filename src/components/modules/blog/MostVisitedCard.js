import Link from "next/link";
import { FiCalendar, FiEye } from "react-icons/fi";
import styles from "./MostVisitedCard.module.css";

const ARTICLE_TYPES = {
  news: "اخبار",
  review: "بررسی",
  suggestion: "پیشنهاد",
  guide: "راهنما",
  comparison: "مقایسه",
  tutorial: "آموزش",
  analysis: "تحلیل",
};

function MostVisitedCard({ article }) {
  if (!article) return null;

  const typeLabel = ARTICLE_TYPES[article.type] || "سایر";
  const href = article.slug ? `/blog/${article.slug}` : `/blog/${article._id}`;

  const authorName = article.author
    ? `${article.author.firstName || ""} ${article.author.lastName || ""}`.trim()
    : "";

  const coverSrc =
    article.coverImage || "/images/most-visited/most-visited2.jpg";

  return (
    <article className={styles["most-visited-blog-item"]}>
      <div className={styles["most-visited-blog-right"]}>
        <img
          src={coverSrc}
          alt={article.title || "تصویر مقاله"}
          loading="lazy"
        />
      </div>

      <div className={styles["most-visited-blog-left"]}>
        <h3 className={styles["most-visited-title"]}>{article.title}</h3>

        <p className={styles["most-visited-desc"]}>
          {article.excerpt || article.content}
        </p>

        <div className={styles["article-details-wrapper"]}>
          <span className={styles["most-visited-date"]}>
            <FiCalendar aria-hidden="true" />
            {article.publishedAt || "۲ تیر ماه ۱۴۰۴"}
          </span>

          <span className={styles["most-visited-view"]}>
            <FiEye aria-hidden="true" />
            {Number(article.views || 0).toLocaleString("fa-IR")} بازدید
          </span>

          {authorName && (
            <span className={styles["most-visited-author"]}>{authorName}</span>
          )}
        </div>

        <div className={styles["most-visited-footer"]}>
          <span className={styles["blog-category-label"]}>{typeLabel}</span>

          <Link href={href} className={styles["more-link"]}>
            ادامه مطلب
          </Link>
        </div>
      </div>
    </article>
  );
}

export default MostVisitedCard;
