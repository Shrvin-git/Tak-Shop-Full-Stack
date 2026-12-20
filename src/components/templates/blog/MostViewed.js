import SectionHeader from "@/components/modules/sections-header/SectionHeader";
import styles from "./MostViewed.module.css";
import MostVisitedCard from "@/components/modules/blog/MostVisitedCard";

function MostViewed({ articles = [] }) {
  const safeArticles = Array.isArray(articles) ? articles : [];

  const mostViewed = [...safeArticles]
    .sort((a, b) => Number(b.views || 0) - Number(a.views || 0))
    .slice(0, 4);

  if (mostViewed.length === 0) return null;

  return (
    <section className={styles["most-visited-blog"]}>
      <SectionHeader
        title="پربازدیدترین ها"
        desc="در این سکشن شما می‌توانید اخبار و مقالات پربازدید یک ماه گذشته را مشاهده بکنید."
      />

      <div className={styles["most-visited-blog-wrapper"]}>
        {mostViewed.map((article) => (
          <MostVisitedCard key={article._id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default MostViewed;
