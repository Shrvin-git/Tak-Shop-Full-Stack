
import Link from "next/link";
import styles from "./NotificationCard.module.css";
import { FiBell, FiChevronLeft } from "react-icons/fi";

function NotificationCard({
  title,
  message,
  read,
  date,
  href,
}) {
  return (
    <article
      className={`${styles.notification} ${
        !read ? styles.unread : ""
      }`}
    >
      <span className={styles.icon}>
        <FiBell />
      </span>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3>{title}</h3>
          {!read && <span className={styles.dot} />}
        </div>

        <p>{message}</p>

        <div className={styles.footer}>
          <span className={styles.date}>{date}</span>

          {href && (
            <Link href={href} className={styles.link}>
              مشاهده
              <FiChevronLeft />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default NotificationCard;
