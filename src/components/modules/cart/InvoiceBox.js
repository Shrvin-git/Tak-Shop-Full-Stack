import { FaArrowLeft, FaCreditCard } from "react-icons/fa";
import styles from "./InvoiceBox.module.css";

const formatPrice = (value) =>
  Math.max(0, Number(value) || 0).toLocaleString("fa-IR");

export default function InvoiceBox({
  totalPrice,
  discount,
  shipping,
  payable,
  step,
  setStep,
  onContinue,
  onConfirm,
  loading = false,
  disabled = false,
}) {
  const isPaymentStep = step === 3;

  const handleAction = () => {
    if (loading || disabled) return;

    if (isPaymentStep) {
      onConfirm?.();
      return;
    }

    if (onContinue) {
      onContinue();
      return;
    }

    if (typeof step === "number" && step < 3) setStep(step + 1);
  };

  return (
    <aside className={styles.invoiceBox}>
      <h2 className={styles.title}>خلاصه سفارش</h2>
      <div className={styles.details}>
        <div className={styles.row}>
          <span>قیمت کالاها</span>
          <strong>{formatPrice(totalPrice)} تومان</strong>
        </div>
        <div className={styles.row}>
          <span>تخفیف</span>
          <strong className={styles.discount}>
            {formatPrice(discount)} تومان
          </strong>
        </div>
        <div className={styles.row}>
          <span>هزینه ارسال</span>
          <strong>
            {Number(shipping) === 0
              ? "رایگان"
              : `${formatPrice(shipping)} تومان`}
          </strong>
        </div>
      </div>
      <div className={styles.total}>
        <span>مبلغ قابل پرداخت</span>
        <strong>{formatPrice(payable)} تومان</strong>
      </div>
      <button
        type="button"
        onClick={handleAction}
        className={styles.confirm}
        disabled={loading || disabled}
      >
        {isPaymentStep ? <FaCreditCard /> : <FaArrowLeft />}
        {isPaymentStep ? "تایید و ثبت سفارش" : "ادامه فرایند خرید"}
      </button>
    </aside>
  );
}
