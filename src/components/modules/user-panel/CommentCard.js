"use client";

import Link from "next/link";
import styles from "./CommentCard.module.css";
import { showSwal } from "@/utils/helper";
import { FiEye, FiTrash2, FiStar } from "react-icons/fi";

function CommentCard({ comments, user }) {
  if (!comments?.length || !user) return null;

  const showBodyComment = (body) => {
    showSwal(body || "متنی برای این کامنت ثبت نشده است.", "", "", "حله");
  };

  const deleteComment = (id) => {
    showSwal(
      "حذف کامنت",
      "آیا از حذف کامنت خودتان اطمینان دارید؟",
      "warning",
      "بله حذف کن",
      async () => {
        try {
          const res = await fetch(`/api/comment/${id}`, {
            method: "DELETE",
          });

          if (res.status === 200) {
            showSwal(
              "حذف شد!",
              "کامنت با موفقیت پاک شد.",
              "success",
              "باشه",
              () => {
                window.location.reload();
              },
            );
          } else {
            const data = await res.json();
            showSwal(
              "خطا",
              data.message || "مشکلی پیش آمد.",
              "error",
              "متوجه شدم",
            );
          }
        } catch (error) {
          console.error(error);
          showSwal(
            "خطای شبکه",
            "اتصال برقرار نشد. لطفاً دوباره تلاش کنید.",
            "error",
            "متوجه شدم",
          );
        }
      },
      "لغو",
      () => {
        showSwal("لغو شد", "عملیات حذف انجام نشد", "info");
      },
    );
  };

  return (
    <div className={styles["comments-table-wrapper"]}>
      <table className={styles["comments-table"]}>
        <thead>
          <tr>
            <th>#</th>
            <th>نام کاربر</th>
            <th>محصول</th>
            <th>تاریخ ثبت</th>
            <th>وضعیت</th>
            <th>امتیاز</th>
            <th className={styles["icon-column"]}>مشاهده</th>
            <th className={styles["icon-column"]}>حذف</th>
          </tr>
        </thead>

        <tbody>
          {comments.map((comment, index) => {
            const product = comment.product;
            const productHref =
              product?._id && product?.category?.slug
                ? `/products/${product.category.slug}/${product._id}`
                : null;

            return (
              <tr key={comment._id}>
                <td>{index + 1}</td>

                <td>
                  <div className={styles["user-name"]}>
                    <span className={styles["user-avatar"]}>
                      {user.firstName?.charAt(0) || "ک"}
                    </span>
                    <span>
                      {user.firstName} {user.lastName}
                    </span>
                  </div>
                </td>

                <td>
                  {productHref ? (
                    <Link href={productHref} className={styles["product-link"]}>
                      {product.title}
                    </Link>
                  ) : (
                    <span className={styles["unavailable-product"]}>
                      محصول ناموجود
                    </span>
                  )}
                </td>

                <td>
                  {comment.createdAt
                    ? new Date(comment.createdAt).toLocaleDateString("fa-IR")
                    : "—"}
                </td>

                <td>
                  <span
                    className={`${styles.status} ${
                      comment.isAccept ? styles.accepted : styles.pending
                    }`}
                  >
                    {comment.isAccept ? "تأیید شده" : "در انتظار تأیید"}
                  </span>
                </td>

                <td>
                  <span className={styles["score-value"]}>
                  
                    {comment.score ?? "—"}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className={styles["action-button"]}
                    onClick={() => showBodyComment(comment.body)}
                    aria-label="مشاهده متن کامنت"
                    title="مشاهده کامنت"
                  >
                    <FiEye />
                  </button>
                </td>

                <td>
                  <button
                    type="button"
                    className={`${styles["action-button"]} ${styles["delete-button"]}`}
                    onClick={() => deleteComment(comment._id)}
                    aria-label="حذف کامنت"
                    title="حذف کامنت"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CommentCard;
