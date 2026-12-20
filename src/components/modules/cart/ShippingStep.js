"use client";

import { useMemo, useState } from "react";
import allProvinces from "@/data/iran-provinces.json";
import InvoiceBox from "./InvoiceBox";
import styles from "./shipping-step.module.css";

const provincesData = Array.isArray(allProvinces?.provinces)
  ? allProvinces.provinces
  : [];
const requiredFields = ["name", "phone", "province", "city", "address"];

export default function ShippingStep({
  step,
  setStep,
  formData,
  setFormData,
  totalPrice,
  discount,
  shipping,
  payable,
}) {
  const [errors, setErrors] = useState({});
  const selectedProvince = formData.province || "";

  const cityOptions = useMemo(() => {
    const province = provincesData.find(
      (item) => item.name === selectedProvince,
    );
    return Array.isArray(province?.cities) ? province.cities : [];
  }, [selectedProvince]);

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const provinceChangeHandler = (event) => {
    const value = event.target.value;
    setFormData((current) => ({ ...current, province: value, city: "" }));
    setErrors((current) => ({ ...current, province: "", city: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    requiredFields.forEach((field) => {
      if (!String(formData[field] || "").trim())
        nextErrors[field] = "تکمیل این فیلد الزامی است.";
    });

    const phone = String(formData.phone || "").replace(/[\s-]/g, "");
    if (phone && !/^09\d{9}$/.test(phone))
      nextErrors.phone = "شماره موبایل معتبر وارد کنید.";

    if (
      formData.postalCode &&
      !/^\d{10}$/.test(String(formData.postalCode).trim())
    ) {
      nextErrors.postalCode = "کد پستی باید ۱۰ رقم باشد.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const continueToPayment = () => {
    if (validate()) setStep(3);
  };

  return (
    <section className={styles.wrapper}>
      <div className={styles.sectionWrapper}>
        <form
          className={styles.formCard}
          onSubmit={(event) => {
            event.preventDefault();
            continueToPayment();
          }}
          noValidate
        >
          <div className={styles.formHeading}>
            <h2>اطلاعات ارسال</h2>
            <p>اطلاعات گیرنده و نشانی تحویل سفارش را وارد کنید.</p>
          </div>

          <div className={styles.fieldGrid}>
            <label className={styles.field}>
              <span>
                نام و نام خانوادگی <b>*</b>
              </span>
              <input
                name="name"
                value={formData.name || ""}
                onChange={changeHandler}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label className={styles.field}>
              <span>
                شماره موبایل <b>*</b>
              </span>
              <input
                name="phone"
                inputMode="tel"
                value={formData.phone || ""}
                onChange={changeHandler}
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>
            <label className={styles.field}>
              <span>ایمیل</span>
              <input
                name="email"
                type="email"
                value={formData.email || ""}
                onChange={changeHandler}
                autoComplete="email"
              />
            </label>
            <label className={styles.field}>
              <span>کد پستی</span>
              <input
                name="postalCode"
                inputMode="numeric"
                value={formData.postalCode || ""}
                onChange={changeHandler}
                aria-invalid={Boolean(errors.postalCode)}
              />
              {errors.postalCode && <small>{errors.postalCode}</small>}
            </label>
            <label className={styles.field}>
              <span>
                استان <b>*</b>
              </span>
              <select
                name="province"
                value={selectedProvince}
                onChange={provinceChangeHandler}
                aria-invalid={Boolean(errors.province)}
              >
                <option value="">استان را انتخاب کنید</option>
                {provincesData.map((province) => (
                  <option key={province.name} value={province.name}>
                    {province.name}
                  </option>
                ))}
              </select>
              {errors.province && <small>{errors.province}</small>}
            </label>
            <label className={styles.field}>
              <span>
                شهر <b>*</b>
              </span>
              <select
                name="city"
                value={formData.city || ""}
                onChange={changeHandler}
                disabled={!selectedProvince}
                aria-invalid={Boolean(errors.city)}
              >
                <option value="">شهر را انتخاب کنید</option>
                {cityOptions.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              {errors.city && <small>{errors.city}</small>}
            </label>
            <label className={styles.field}>
              <span>پلاک</span>
              <input
                name="plaque"
                value={formData.plaque || ""}
                onChange={changeHandler}
              />
            </label>
            <label className={styles.field}>
              <span>واحد</span>
              <input
                name="unit"
                value={formData.unit || ""}
                onChange={changeHandler}
              />
            </label>
            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>
                آدرس کامل <b>*</b>
              </span>
              <textarea
                name="address"
                rows={4}
                value={formData.address || ""}
                onChange={changeHandler}
                aria-invalid={Boolean(errors.address)}
              />
              {errors.address && <small>{errors.address}</small>}
            </label>
          </div>
        </form>

        <InvoiceBox
          totalPrice={totalPrice}
          discount={discount}
          shipping={shipping}
          payable={payable}
          step={step}
          setStep={setStep}
          onContinue={continueToPayment}
        />
      </div>
    </section>
  );
}
