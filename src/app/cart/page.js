"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import EmptyCart from "@/components/modules/cart/EmptyCart";
import OrderComplete from "@/components/modules/cart/OrderComplete";
import PaymentStep from "@/components/modules/cart/PaymentStep";
import ShippingStep from "@/components/modules/cart/ShippingStep";
// import Stepper from "@/components/modules/stepper/Stepper";
import RelatedProduct from "@/components/templates/related-product/RelatedProduct";
import CartOverview from "@/components/modules/cart/CartOverview";
import styles from "@/styles/Cart.module.css";

const SHIPPING_COST = 50000;
const CART_STORAGE_KEY = "cart";

const readCart = () => {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = storedCart ? JSON.parse(storedCart) : [];
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
};

export default function Page() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [cart, setCart] = useState([]);
  const [discount] = useState(0);
  const [orderData, setOrderData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");

  useEffect(() => {
    const syncCart = () => setCart(readCart());
    syncCart();
    window.addEventListener("storage", syncCart);
    window.addEventListener("cartUpdated", syncCart);

    return () => {
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("cartUpdated", syncCart);
    };
  }, []);

  const persistCart = useCallback((nextCart) => {
    setCart(nextCart);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  const changeQuantity = useCallback(
    (id, amount) => {
      const nextCart = cart.map((item) => {
        if (item.id !== id) return item;

        const count = Math.max(1, Number(item.count) || 1);
        const stockValue = Number(item.stock);
        const hasStockLimit =
          item.stock !== undefined &&
          item.stock !== null &&
          Number.isFinite(stockValue);
        const nextCount = Math.max(1, count + amount);

        return {
          ...item,
          count:
            hasStockLimit && stockValue > 0
              ? Math.min(nextCount, stockValue)
              : count,
        };
      });

      persistCart(nextCart);
    },
    [cart, persistCart],
  );

  const increaseItem = useCallback(
    (id) => changeQuantity(id, 1),
    [changeQuantity],
  );
  const decreaseItem = useCallback(
    (id) => changeQuantity(id, -1),
    [changeQuantity],
  );

  const removeItem = useCallback(
    (id) => {
      persistCart(cart.filter((item) => item.id !== id));
    },
    [cart, persistCart],
  );

  const itemsCount = useMemo(
    () =>
      cart.reduce((sum, item) => sum + Math.max(0, Number(item.count) || 0), 0),
    [cart],
  );

  const totalPrice = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const price = Math.max(0, Number(item.price) || 0);
        const count = Math.max(0, Number(item.count) || 0);
        return sum + price * count;
      }, 0),
    [cart],
  );

  const shipping = cart.length ? SHIPPING_COST : 0;
  const payable = Math.max(totalPrice - discount + shipping, 0);

  const submitOrder = async (paymentMethod) => {
    if (isSubmitting || !cart.length) return;

    const unavailableItem = cart.find((item) => {
      const stock = Number(item.stock);
      const count = Math.max(1, Number(item.count) || 1);
      const hasStockLimit =
        item.stock !== undefined &&
        item.stock !== null &&
        Number.isFinite(stock);
      return hasStockLimit && (stock <= 0 || count > stock);
    });

    if (unavailableItem) {
      setOrderError(
        `موجودی محصول «${unavailableItem.name || "انتخاب‌شده"}» کافی نیست. سبد خرید را بررسی کنید.`,
      );
      return;
    }

    setIsSubmitting(true);
    setOrderError("");

    const items = cart.map((item) => ({
      product: item.id,
      count: Math.max(1, Number(item.count) || 1),
    }));

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          totalPrice,
          discount,
          shipping,
          payable,
          paymentMethod,
          shippingAddress: formData,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.order) {
        setOrderError(
          data?.message || "ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.",
        );
        return;
      }

      setOrderData(data.order);
      setCart([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      window.dispatchEvent(new Event("cartUpdated"));
      setStep(4);
    } catch (error) {
      console.error("Order Submission Error:", error);
      setOrderError("ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.cartSectionWrapper}>
          {step === 4 ? (
            <OrderComplete order={orderData} />
          ) : cart.length === 0 ? (
            <EmptyCart />
          ) : (
            <>
              {/* <Stepper step={step} setStep={setStep} /> */}

              {isSubmitting ? (
                <div
                  className={styles.loading}
                  role="status"
                  aria-live="polite"
                >
                  <span className={styles.spinner} aria-hidden="true" />
                  <strong>در حال ثبت سفارش...</strong>
                  <span>لطفاً تا پایان فرایند، صفحه را نبندید.</span>
                </div>
              ) : (
                <>
                  {step === 1 && (
                    <CartOverview
                      cart={cart}
                      inc={increaseItem}
                      dec={decreaseItem}
                      remove={removeItem}
                      itemsCount={itemsCount}
                      totalPrice={totalPrice}
                      discount={discount}
                      shipping={shipping}
                      payable={payable}
                      step={step}
                      setStep={setStep}
                    />
                  )}

                  {step === 2 && (
                    <ShippingStep
                      step={step}
                      setStep={setStep}
                      formData={formData}
                      setFormData={setFormData}
                      totalPrice={totalPrice}
                      discount={discount}
                      shipping={shipping}
                      payable={payable}
                    />
                  )}

                  {step === 3 && (
                    <PaymentStep
                      setStep={setStep}
                      totalPrice={totalPrice}
                      discount={discount}
                      shipping={shipping}
                      payable={payable}
                      onSubmitOrder={submitOrder}
                      isSubmitting={isSubmitting}
                      error={orderError}
                    />
                  )}
                </>
              )}

              <RelatedProduct />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
