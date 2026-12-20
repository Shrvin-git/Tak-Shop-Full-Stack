import CartItemCard from "./CartItemCard";
import InvoiceBox from "./InvoiceBox";
import styles from "./CartOverview.module.css";

export default function CartOverview({
  cart,
  inc,
  dec,
  remove,
  itemsCount,
  totalPrice,
  discount,
  shipping,
  step,
  setStep,
  payable,
}) {
  return (
    <section className={styles.cartWrapper}>
      <div className={styles.cartItems}>
        <div className={styles.listHeader}>
          <h2>سبد خرید</h2>
          <span>{itemsCount.toLocaleString("fa-IR")} کالا</span>
        </div>
        <div className={styles.itemsList}>
          {cart.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              onInc={() => inc(item.id)}
              onDec={() => dec(item.id)}
              onRemove={() => remove(item.id)}
            />
          ))}
        </div>
      </div>
      <InvoiceBox
        totalPrice={totalPrice}
        discount={discount}
        shipping={shipping}
        payable={payable}
        step={step}
        setStep={setStep}
      />
    </section>
  );
}
