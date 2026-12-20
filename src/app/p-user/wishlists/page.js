
"use client";

import UserPanelHeader from "@/components/modules/user-panel/UserPanelHeader";
import WishListProductCard from "@/components/modules/user-panel/WishListProductCard";
import styles from "@/styles/p-user/WishlistProduct.module.css";
import { useCallback, useEffect, useState } from "react";

function Page() {
  const [wishlists, setWishLists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlists = async () => {
      try {
        const res = await fetch("/api/wishlist");

        if (!res.ok) throw new Error("خطا در دریافت علاقه‌مندی‌ها");

        const data = await res.json();
        setWishLists(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlists();
  }, []);

  const handleDelete = useCallback((favoriteId) => {
    setWishLists((prev) =>
      prev.filter((item) => item._id !== favoriteId)
    );
  }, []);

  return (
    <section className={styles["wishlist-page"]}>
      <UserPanelHeader
        title="علاقه‌مندی‌ها"
        desc="در این بخش می‌توانید محصولات مورد علاقه خود را مشاهده و مدیریت کنید."
      />

      <div className={styles["wishlist-content"]}>
        {loading ? (
          <div className={styles["wishlist-state"]}>
            <span className={styles["loading-spinner"]} />
            <span>در حال دریافت علاقه‌مندی‌ها...</span>
          </div>
        ) : wishlists.length > 0 ? (
          <div className={styles["wishlist-grid"]}>
            {wishlists.map((item) => (
              <WishListProductCard
                key={item._id}
                favoriteId={item._id}
                onDelete={handleDelete}
                {...item.product}
              />
            ))}
          </div>
        ) : (
          <div className={styles["wishlist-empty"]}>
          
            <h3>هنوز محصولی انتخاب نکرده‌اید</h3>
            <p>
              محصولاتی که به علاقه‌مندی‌های خود اضافه می‌کنید، در این قسمت
              نمایش داده می‌شوند.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Page;
