import { FiBookOpen, FiCalendar } from "react-icons/fi";
import styles from "./BlogNav.module.css";

const FEATURED_POSTS = [
  {
    id: "laptop",
    className: "blog2",
    image: "/images/blog-imgs/6.jpg",
    alt: "بهترین لپ‌تاپ‌های گیمینگ سال 2025",
    title: "بهترین لپ تاپ های گیمینگ سال 2025",
    date: "9 بهمن",
    category: "پیشنهادات",
  },
  {
    id: "samsung",
    className: "blog3",
    image: "/images/blog-imgs/2.png",
    alt: "معرفی و بررسی گوشی سامسونگ S25 Ultra",
    title: "معرفی و بررسی گوشی سامسونگ S25 Ultra",
    date: "9 بهمن",
    category: "پیشنهادات",
  },
  {
    id: "rtx",
    className: "blog4",
    image: "/images/blog-imgs/3.png",
    alt: "کارت گرافیک RTX 5090",
    title: "کارت گرافیک RTX 5090 معرفی شد!",
    date: "9 بهمن",
    category: "نقد و بررسی",
  },
];

function BlogNav() {
  const [firstPost, ...restPosts] = FEATURED_POSTS;

  return (
    <section className={styles["blog-header"]}>
      {/* سمت راست */}
      <div className={styles["blog-header-righ"]}>
        <div className={styles["blog1"]}>
          <img src="/images/blog-imgs/1png.png" alt="بنر وبلاگ تک‌شاپ" />
        </div>

        <PostCard post={firstPost} />
      </div>

      {/* سمت چپ */}
      <div className={styles["blog-header-left"]}>
        {restPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

function PostCard({ post }) {
  return (
    <article className={`${styles[post.className]} ${styles["blog-card"]}`}>
      <img src={post.image} alt={post.alt} loading="lazy" />

      <div className={styles["blog-desc"]}>
        <div className={styles["blog-desc-wrapper"]}>
          <h2 className={styles["blog-desc-title"]}>{post.title}</h2>

          <div className={styles["blog-info"]}>
            <span className={styles["blog-info-date"]}>
              <FiCalendar aria-hidden="true" />
              {post.date}
            </span>

            <span className={styles["blog-info-category"]}>
              <FiBookOpen aria-hidden="true" />
              {post.category}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default BlogNav;
