"use client";

import styles from "./AddProductForm.module.css";
import { useEffect, useState } from "react";

const initialFormState = {
  title: "",
  slug: "",
  brand: "",
  price: "",
  discountPrice: "",
  stock: "",
  sku: "",
  shortDescription: "",
  description: "",
  status: "draft",
  isFeatured: false,
};

const initialDimensionsState = {
  length: "",
  width: "",
  height: "",
  weight: "",
};

const initialVariantState = {
  sku: "",
  price: "",
  stock: "",
  attributes: [],
};

function AddProductForm({
  isOpen,
  onClose,
  mode = "create",
  selectedProduct = null,
  onSuccess,
}) {
  const [form, setForm] = useState(initialFormState);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [dynamicAttributes, setDynamicAttributes] = useState({});
  const [images, setImages] = useState([]);
  const [attributeName, setAttributeName] = useState("");
  const [attributeValue, setAttributeValue] = useState("");
  const [attributes, setAttributes] = useState([]);
  const [variant, setVariant] = useState(initialVariantState);
  const [variants, setVariants] = useState([]);
  const [dimensions, setDimensions] = useState(initialDimensionsState);
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);

  const isEditMode = mode === "update";

  const resetForm = () => {
    setForm(initialFormState);
    setSelectedCategory("");
    setDynamicAttributes({});
    setImages([]);
    setAttributeName("");
    setAttributeValue("");
    setAttributes([]);
    setVariant(initialVariantState);
    setVariants([]);
    setDimensions(initialDimensionsState);
    setTagInput("");
    setTags([]);
    setLoading(false);
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDimensionChange = (event) => {
    const { name, value } = event.target;

    setDimensions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVariantChange = (event) => {
    const { name, value } = event.target;

    setVariant((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAttributeAdd = () => {
    const name = attributeName.trim();
    const value = attributeValue.trim();

    if (!name || !value) return;

    if (attributes.some((attribute) => attribute.name === name)) return;

    setAttributes((prev) => [...prev, { name, value }]);
    setAttributeName("");
    setAttributeValue("");
  };

  const handleAttributeRemove = (index) => {
    setAttributes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleTagAdd = (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    const value = tagInput.trim();

    if (!value || tags.includes(value)) return;

    setTags((prev) => [...prev, value]);
    setTagInput("");
  };

  const handleTagRemove = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleImageChange = (event) => {
    setImages(Array.from(event.target.files || []));
  };

  const buildPayload = () => {
    const dynamicAttrsArray = Object.entries(dynamicAttributes).map(
      ([name, value]) => ({
        name,
        value,
      }),
    );

    return {
      ...form,
      category: selectedCategory || null,
      attributes: [...attributes, ...dynamicAttrsArray],
      variants,
      variant,
      dimensions,
      tags,
      images,
      isFeatured: Boolean(form.isFeatured),
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const payload = buildPayload();
      const formData = new FormData();

      Object.keys(payload).forEach((key) => {
        if (
          ![
            "images",
            "attributes",
            "variants",
            "variant",
            "dimensions",
            "tags",
          ].includes(key)
        ) {
          formData.append(key, payload[key]);
        }
      });

      formData.append("attributes", JSON.stringify(payload.attributes));
      formData.append("variants", JSON.stringify(payload.variants));
      formData.append("variant", JSON.stringify(payload.variant || {}));
      formData.append("dimensions", JSON.stringify(payload.dimensions));
      formData.append("tags", JSON.stringify(payload.tags));

      images.forEach((file) => {
        formData.append("images", file);
      });

      const url =
        isEditMode && selectedProduct?._id
          ? `/api/product/${selectedProduct._id}`
          : "/api/product";

      const method = isEditMode && selectedProduct?._id ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.message || "خطا در ذخیره محصول");
      }

      const result = await response.json();

      await onSuccess?.(result);
      resetForm();
      onClose?.();
    } catch (error) {
      console.error("Submit error:", error);
      window.alert(error.message || "خطای نامشخص در ثبت محصول");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetch("/api/category");
        const data = await response.json();

        setCategories(
          Array.isArray(data.allCategories) ? data.allCategories : [],
        );
      } catch (error) {
        console.error("Category loading error:", error);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    if (!isEditMode || !selectedProduct) {
      resetForm();
      return;
    }

    setForm({
      title: selectedProduct.title || "",
      slug: selectedProduct.slug || "",
      brand: selectedProduct.brand || "",
      price: selectedProduct.price ?? "",
      discountPrice: selectedProduct.discountPrice ?? "",
      stock: selectedProduct.stock ?? "",
      sku: selectedProduct.sku || "",
      shortDescription: selectedProduct.shortDescription || "",
      description: selectedProduct.description || "",
      status: selectedProduct.status || "draft",
      isFeatured: Boolean(selectedProduct.isFeatured),
    });

    const categoryId =
      typeof selectedProduct.category === "object"
        ? selectedProduct.category?._id
        : selectedProduct.category;

    setSelectedCategory(categoryId || "");
    setAttributes(selectedProduct.attributes || []);

    const dynAttrs = {};

    selectedProduct.attributes?.forEach((attribute) => {
      dynAttrs[attribute.name] = attribute.value;
    });

    setDynamicAttributes(dynAttrs);
    setDimensions(selectedProduct.dimensions || initialDimensionsState);
    setTags(selectedProduct.tags || []);
    setVariants(selectedProduct.variants || []);
    setVariant(selectedProduct.variant || initialVariantState);
    setImages([]);
  }, [isOpen, selectedProduct, isEditMode]);

  useEffect(() => {
    if (!selectedCategory) {
      setDynamicAttributes({});
      return;
    }

    const selectedCat = categories.find(
      (category) => category._id === selectedCategory,
    );

    if (!selectedCat?.attributeGroups) return;

    setDynamicAttributes((prev) => {
      const nextAttributes = {};

      selectedCat.attributeGroups.forEach((group) => {
        group.attributes.forEach((attribute) => {
          nextAttributes[attribute.name] = prev[attribute.name] ?? "";
        });
      });

      return nextAttributes;
    });
  }, [selectedCategory, categories]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !loading) {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading, onClose]);

  if (!isOpen) return null;

  const currentCategory = categories.find(
    (category) => category._id === selectedCategory,
  );

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose?.();
        }
      }}
    >
      <div
        className={styles.modalContent}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-form-title"
      >
        <div className={styles.modalHeader}>
          <div className={styles.modalHeader__content}>
            <span className={styles.modalHeader__eyebrow}>مدیریت محصولات</span>
            <h2 id="product-form-title">
              {isEditMode ? "ویرایش محصول" : "افزودن محصول جدید"}
            </h2>
            <p>اطلاعات محصول، مشخصات و موجودی آن را مدیریت کنید.</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={styles.closeBtn}
            disabled={loading}
            aria-label="بستن فرم"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.productForm}>
          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۱</span>
              <div>
                <h3>اطلاعات اصلی</h3>
                <p>مشخصات پایه و اطلاعات انتشار محصول</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="product-title">عنوان محصول</label>
                <input
                  id="product-title"
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleInputChange}
                  placeholder="عنوان محصول را وارد کنید"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-slug">اسلاگ</label>
                <input
                  id="product-slug"
                  type="text"
                  name="slug"
                  value={form.slug}
                  onChange={handleInputChange}
                  placeholder="product-slug"
                  dir="ltr"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-brand">برند</label>
                <input
                  id="product-brand"
                  type="text"
                  name="brand"
                  value={form.brand}
                  onChange={handleInputChange}
                  placeholder="نام برند"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-sku">SKU</label>
                <input
                  id="product-sku"
                  type="text"
                  name="sku"
                  value={form.sku}
                  onChange={handleInputChange}
                  placeholder="شناسه محصول"
                  dir="ltr"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-status">وضعیت انتشار</label>
                <select
                  id="product-status"
                  name="status"
                  value={form.status}
                  onChange={handleInputChange}
                >
                  <option value="draft">پیش‌نویس</option>
                  <option value="published">منتشر شده</option>
                  <option value="archived">بایگانی</option>
                </select>
              </div>

              <div className={`${styles.formGroup} ${styles.checkboxGroup}`}>
                <label htmlFor="product-featured">
                  <input
                    id="product-featured"
                    type="checkbox"
                    name="isFeatured"
                    checked={form.isFeatured}
                    onChange={handleInputChange}
                  />
                  <span>نمایش به‌عنوان محصول ویژه</span>
                </label>
              </div>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۲</span>
              <div>
                <h3>قیمت و موجودی</h3>
                <p>قیمت‌گذاری و تعداد محصولات قابل فروش</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="product-price">قیمت اصلی</label>
                <input
                  id="product-price"
                  type="number"
                  min="0"
                  name="price"
                  value={form.price}
                  onChange={handleInputChange}
                  placeholder="قیمت به تومان"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-discount">قیمت با تخفیف</label>
                <input
                  id="product-discount"
                  type="number"
                  min="0"
                  name="discountPrice"
                  value={form.discountPrice}
                  onChange={handleInputChange}
                  placeholder="قیمت پس از تخفیف"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-stock">موجودی انبار</label>
                <input
                  id="product-stock"
                  type="number"
                  min="0"
                  name="stock"
                  value={form.stock}
                  onChange={handleInputChange}
                  placeholder="تعداد موجود"
                />
              </div>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۳</span>
              <div>
                <h3>توضیحات محصول</h3>
                <p>معرفی و شرح کامل محصول</p>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="product-short-description">توضیح کوتاه</label>
              <textarea
                id="product-short-description"
                name="shortDescription"
                value={form.shortDescription}
                onChange={handleInputChange}
                placeholder="توضیح مختصری درباره محصول بنویسید"
                rows={3}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="product-description">توضیحات کامل</label>
              <textarea
                id="product-description"
                name="description"
                value={form.description}
                onChange={handleInputChange}
                placeholder="توضیحات کامل محصول را وارد کنید"
                rows={6}
              />
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۴</span>
              <div>
                <h3>دسته‌بندی و ویژگی‌های تخصصی</h3>
                <p>انتخاب دسته‌بندی و تکمیل مشخصات مرتبط</p>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="product-category">دسته‌بندی محصول</label>
              <select
                id="product-category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
              >
                <option value="">انتخاب دسته‌بندی</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name ||
                      category.title ||
                      category.label ||
                      category.categoryName ||
                      "(بدون نام)"}
                  </option>
                ))}
              </select>
            </div>

            {currentCategory?.attributeGroups?.length > 0 && (
              <div className={styles.dynamicAttributes}>
                {currentCategory.attributeGroups.map((group) => (
                  <div key={group.name} className={styles.attributeGroup}>
                    <h4 className={styles.attrHeader}>{group.title}</h4>

                    <div className={styles.formGrid}>
                      {group.attributes.map((attribute) => (
                        <div key={attribute.name} className={styles.formGroup}>
                          <label>{attribute.label}</label>
                          <input
                            type="text"
                            value={dynamicAttributes[attribute.name] || ""}
                            onChange={(event) =>
                              setDynamicAttributes((prev) => ({
                                ...prev,
                                [attribute.name]: event.target.value,
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۵</span>
              <div>
                <h3>ویژگی‌های دلخواه</h3>
                <p>افزودن مشخصات تکمیلی برای محصول</p>
              </div>
            </div>

            <div className={styles.inlineRow}>
              <input
                type="text"
                placeholder="نام ویژگی"
                value={attributeName}
                onChange={(event) => setAttributeName(event.target.value)}
              />

              <input
                type="text"
                placeholder="مقدار ویژگی"
                value={attributeValue}
                onChange={(event) => setAttributeValue(event.target.value)}
              />

              <button
                type="button"
                onClick={handleAttributeAdd}
                disabled={!attributeName.trim() || !attributeValue.trim()}
              >
                افزودن ویژگی
              </button>
            </div>

            {attributes.length > 0 && (
              <ul className={styles.attributeList}>
                {attributes.map((attribute, index) => (
                  <li key={`${attribute.name}-${index}`}>
                    <span>
                      <strong>{attribute.name}</strong>
                      <span>{attribute.value}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => handleAttributeRemove(index)}
                      aria-label={`حذف ویژگی ${attribute.name}`}
                    >
                      حذف
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۶</span>
              <div>
                <h3>ابعاد و وزن</h3>
                <p>اطلاعات فیزیکی محصول</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="product-length">طول</label>
                <input
                  id="product-length"
                  type="number"
                  min="0"
                  name="length"
                  value={dimensions.length}
                  onChange={handleDimensionChange}
                  placeholder="سانتی‌متر"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-width">عرض</label>
                <input
                  id="product-width"
                  type="number"
                  min="0"
                  name="width"
                  value={dimensions.width}
                  onChange={handleDimensionChange}
                  placeholder="سانتی‌متر"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-height">ارتفاع</label>
                <input
                  id="product-height"
                  type="number"
                  min="0"
                  name="height"
                  value={dimensions.height}
                  onChange={handleDimensionChange}
                  placeholder="سانتی‌متر"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="product-weight">وزن</label>
                <input
                  id="product-weight"
                  type="number"
                  min="0"
                  name="weight"
                  value={dimensions.weight}
                  onChange={handleDimensionChange}
                  placeholder="گرم"
                />
              </div>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۷</span>
              <div>
                <h3>تگ‌های محصول</h3>
                <p>افزودن کلمات کلیدی برای دسته‌بندی بهتر</p>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="product-tags">تگ جدید</label>
              <input
                id="product-tags"
                type="text"
                placeholder="تگ را وارد کنید و Enter بزنید"
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                onKeyDown={handleTagAdd}
              />
            </div>

            {tags.length > 0 && (
              <div className={styles.tagList}>
                {tags.map((tag) => (
                  <span key={tag} className={styles.tagItem}>
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleTagRemove(tag)}
                      aria-label={`حذف تگ ${tag}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۸</span>
              <div>
                <h3>تصاویر محصول</h3>
                <p>انتخاب تصاویر برای نمایش در فروشگاه</p>
              </div>
            </div>

            <div className={styles.fileUpload}>
              <input
                id="product-images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
              />
              <label htmlFor="product-images">
                <span className={styles.fileUpload__icon}>↑</span>
                <strong>انتخاب تصاویر محصول</strong>
                <span>
                  {images.length > 0
                    ? `${images.length} تصویر انتخاب شده`
                    : "امکان انتخاب چند تصویر وجود دارد"}
                </span>
              </label>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionHeader__number}>۰۹</span>
              <div>
                <h3>واریانت محصول</h3>
                <p>مشخصات نسخه یا حالت متغیر محصول</p>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="variant-sku">SKU واریانت</label>
                <input
                  id="variant-sku"
                  type="text"
                  name="sku"
                  value={variant.sku}
                  onChange={handleVariantChange}
                  dir="ltr"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="variant-price">قیمت واریانت</label>
                <input
                  id="variant-price"
                  type="number"
                  min="0"
                  name="price"
                  value={variant.price}
                  onChange={handleVariantChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="variant-stock">موجودی واریانت</label>
                <input
                  id="variant-stock"
                  type="number"
                  min="0"
                  name="stock"
                  value={variant.stock}
                  onChange={handleVariantChange}
                />
              </div>
            </div>
          </section>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className={styles.cancelButton}
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={loading}
              className={styles.submitButton}
            >
              {loading
                ? "در حال ذخیره..."
                : isEditMode
                  ? "ثبت تغییرات"
                  : "افزودن محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProductForm;
