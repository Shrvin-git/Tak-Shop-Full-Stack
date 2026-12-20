"use client";

import { showSwal } from "@/utils/helper";
import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "@/styles/p-admin/category.module.css";

function Page() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    icon: "",
    banner: "",
    parent: null,
    status: "active",
    description: "",
  });

  const [attributeName, setAttributeName] = useState("");
  const [attributeValue, setAttributeValue] = useState("");
  const [attributes, setAttributes] = useState([]);

  const [filterName, setFilterName] = useState("");
  const [filterLabel, setFilterLabel] = useState("");
  const [filterType, setFilterType] = useState("select");
  const [filters, setFilters] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "parent" ? value || null : value,
    }));
  };

  const addAttribute = () => {
    const name = attributeName.trim();
    const label = attributeValue.trim();

    if (!name || !label) return;

    if (attributes.some((attribute) => attribute.name === name)) {
      showSwal("تکراری", "این خصوصیت قبلاً اضافه شده است.", "warning");
      return;
    }

    setAttributes((prev) => [...prev, { name, label }]);
    setAttributeName("");
    setAttributeValue("");
  };

  const removeAttribute = (index) => {
    setAttributes((prev) => prev.filter((_, i) => i !== index));
  };

  const addFilter = () => {
    const name = filterName.trim();
    const label = filterLabel.trim();

    if (!name || !label) return;

    if (filters.some((filter) => filter.name === name)) {
      showSwal("تکراری", "این فیلتر قبلاً اضافه شده است.", "warning");
      return;
    }

    setFilters((prev) => [...prev, { name, label, type: filterType }]);
    setFilterName("");
    setFilterLabel("");
    setFilterType("select");
  };

  const removeFilter = (index) => {
    setFilters((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const payload = {
      ...form,
      attributes,
      filters,
    };

    try {
      setIsSubmitting(true);

      const res = await fetch("/api/category", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.status === 201) {
        showSwal(
          "موفق",
          "دسته‌بندی با موفقیت ساخته شد.",
          "success",
          "مرسی",
          () => router.push("/p-admin/category"),
        );
      } else {
        showSwal(
          "خطا",
          data.message || "ساخت دسته‌بندی با مشکل مواجه شد.",
          "error",
        );
      }
    } catch (error) {
      showSwal(
        "خطای شبکه",
        "ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles["admin-page"]}>
      <div className={styles["admin-page__content"]}>
        <div className={styles["category-create"]}>
          <div className={styles["category-heading"]}>
            <h2 className={styles["category-title"]}>ایجاد دسته‌بندی جدید</h2>
            <p className={styles["category-subtitle"]}>
              اطلاعات دسته‌بندی و مشخصات مربوط به آن را وارد کنید.
            </p>
          </div>

          <form className={styles["category-form"]} onSubmit={handleSubmit}>
            <section className={styles["form-section"]}>
              <h3 className={styles["section-title"]}>اطلاعات اصلی</h3>

              <div className={styles["row"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="category-title">عنوان دسته</label>
                  <input
                    id="category-title"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="مثلاً پوشاک مردانه"
                    required
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="category-slug">اسلاگ (Slug)</label>
                  <input
                    id="category-slug"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="مثلاً men-clothes"
                    required
                  />
                </div>
              </div>

              <div className={styles["row"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="category-icon">آیکون</label>
                  <input
                    id="category-icon"
                    name="icon"
                    value={form.icon}
                    onChange={handleChange}
                    placeholder="آدرس آیکون"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="category-banner">تصویر بنر</label>
                  <input
                    id="category-banner"
                    name="banner"
                    value={form.banner}
                    onChange={handleChange}
                    placeholder="آدرس تصویر"
                  />
                </div>
              </div>

              <div className={styles["row"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="category-parent">دسته مادر</label>
                  <select
                    id="category-parent"
                    name="parent"
                    value={form.parent ?? ""}
                    onChange={handleChange}
                  >
                    <option value="">بدون دسته مادر</option>
                  </select>
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="category-status">وضعیت</label>
                  <select
                    id="category-status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="active">فعال</option>
                    <option value="draft">پیش‌نویس</option>
                  </select>
                </div>
              </div>

              <div className={styles["form-group"]}>
                <label htmlFor="category-description">توضیحات</label>
                <textarea
                  id="category-description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="توضیحات دسته‌بندی را وارد کنید..."
                  rows={5}
                />
              </div>
            </section>

            <section className={styles["form-section"]}>
              <div className={styles["section-heading"]}>
                <div>
                  <h3 className={styles["section-title"]}>
                    خصوصیات (Attributes)
                  </h3>
                  <p className={styles["section-description"]}>
                    ویژگی‌هایی که برای محصولات این دسته‌بندی در نظر گرفته
                    می‌شوند.
                  </p>
                </div>
                <span className={styles["section-count"]}>
                  {attributes.length} خصوصیت
                </span>
              </div>

              <div className={styles["dynamic-fields"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="attribute-name">نام خصوصیت</label>
                  <input
                    id="attribute-name"
                    value={attributeName}
                    onChange={(e) => setAttributeName(e.target.value)}
                    placeholder="مثلاً cpu"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="attribute-label">عنوان خصوصیت</label>
                  <input
                    id="attribute-label"
                    value={attributeValue}
                    onChange={(e) => setAttributeValue(e.target.value)}
                    placeholder="مثلاً پردازنده"
                  />
                </div>

                <button
                  type="button"
                  className={styles["add-btn"]}
                  onClick={addAttribute}
                >
                  افزودن خصوصیت
                </button>
              </div>

              {attributes.length > 0 && (
                <div className={styles["item-list"]}>
                  {attributes.map((attribute, index) => (
                    <div
                      className={styles["dynamic-item"]}
                      key={attribute.name}
                    >
                      <div className={styles["dynamic-item-info"]}>
                        <code>{attribute.name}</code>
                        <span>{attribute.label}</span>
                      </div>

                      <button
                        type="button"
                        className={styles["remove-btn"]}
                        onClick={() => removeAttribute(index)}
                        aria-label={`حذف خصوصیت ${attribute.label}`}
                      >
                        حذف
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className={styles["form-section"]}>
              <div className={styles["section-heading"]}>
                <div>
                  <h3 className={styles["section-title"]}>فیلترها (Filters)</h3>
                  <p className={styles["section-description"]}>
                    فیلترهایی که کاربران برای محدود کردن محصولات استفاده
                    می‌کنند.
                  </p>
                </div>
                <span className={styles["section-count"]}>
                  {filters.length} فیلتر
                </span>
              </div>

              <div className={styles["dynamic-fields"]}>
                <div className={styles["form-group"]}>
                  <label htmlFor="filter-name">نام فیلتر</label>
                  <input
                    id="filter-name"
                    value={filterName}
                    onChange={(e) => setFilterName(e.target.value)}
                    placeholder="مثلاً brand"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="filter-label">عنوان فیلتر</label>
                  <input
                    id="filter-label"
                    value={filterLabel}
                    onChange={(e) => setFilterLabel(e.target.value)}
                    placeholder="مثلاً برند"
                  />
                </div>

                <div className={styles["form-group"]}>
                  <label htmlFor="filter-type">نوع فیلتر</label>
                  <select
                    id="filter-type"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="select">Select</option>
                    <option value="range">Range</option>
                    <option value="checkbox">Checkbox</option>
                  </select>
                </div>

                <button
                  type="button"
                  className={styles["add-btn"]}
                  onClick={addFilter}
                >
                  افزودن فیلتر
                </button>
              </div>

              {filters.length > 0 && (
                <div className={styles["item-list"]}>
                  {filters.map((filter, index) => (
                    <div className={styles["dynamic-item"]} key={filter.name}>
                      <div className={styles["dynamic-item-info"]}>
                        <code>{filter.name}</code>
                        <span>{filter.label}</span>
                        <span className={styles["filter-type"]}>
                          {filter.type}
                        </span>
                      </div>

                      <button
                        type="button"
                        className={styles["remove-btn"]}
                        onClick={() => removeFilter(index)}
                        aria-label={`حذف فیلتر ${filter.label}`}
                      >
                        حذف
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className={styles["form-actions"]}>
              <button
                type="submit"
                className={styles["submit-btn"]}
                disabled={isSubmitting}
              >
                {isSubmitting ? "در حال ذخیره..." : "ذخیره دسته‌بندی"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Page;
