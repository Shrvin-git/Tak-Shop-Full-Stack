
import Form from "@/components/templates/contact-us/Form";
import styles from "@/styles/contact-us.module.css";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

function Page() {
  return (
    <main className={styles["contact-us"]}>
      <div className="container">
        <section className={styles["contact-us-wrapper"]}>
          <div className={styles["contact-us-right"]}>
            <h1>ارتباط با تک شاپ</h1>

            <p>
              اگه مطمئن نیستی دقیقاً چی نیاز داری، اشکالی نداره! فقط اطلاعات
              تماس‌ت رو وارد کن و یه توضیح کوچیک درباره مشکلت یا سوالت برامون
              بنویس. ما اینجاییم تا راهنمایی‌ت کنیم. کارشناسان تک‌شاپ خیلی زود
              باهات تماس می‌گیرن و کمکت می‌کنن بهترین تصمیم رو بگیری.
            </p>

            <div className={styles.info}>
              <a href="mailto:takshoppp@gmail.com">
                <FiMail aria-hidden="true" />
                <span dir="ltr">takshoppp@gmail.com</span>
              </a>

              <div>
                <FiMapPin aria-hidden="true" />
                <span>تهران - ولیعصر - پلاک 188</span>
              </div>

              <a href="tel:+982112345678">
                <FiPhone aria-hidden="true" />
                <span dir="ltr">021-12345678</span>
              </a>
            </div>
          </div>

          <Form />
        </section>
      </div>
    </main>
  );
}

export default Page;
