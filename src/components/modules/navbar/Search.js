
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IoClose, IoSearchOutline, IoTimeOutline } from "react-icons/io5";
import styles from "./Search.module.css";
import SearchResultItem from "./SearchResultItem";

const QUICK_TAGS = ["لپ‌تاپ", "گوشی", "هدفون", "apple", "ساعت هوشمند"];

const EMPTY_RESULTS = {
  products: [],
  articles: [],
  categories: [],
};

const normalize = {
  product: (product) => ({
    id: product._id,
    type: "product",
    title: product.title,
    subtitle: "محصول",
    image: product.images?.[0] ?? null,
    price: product.price,
    href: `/products/${product.category?.slug || product.category?._id || "unknown"}/${product._id}`,
  }),

  article: (article) => ({
    id: article._id,
    type: "article",
    title: article.title,
    subtitle: "مقاله",
    image: article.coverImage ?? null,
    href: `/blog/${article._id}`,
  }),

  category: (category) => ({
    id: category._id,
    type: "category",
    title: category.title,
    subtitle: "دسته‌بندی",
    image: category.image ?? null,
    href: `/categories/${category.slug || category._id}`,
  }),
};

export default function Search({ isOpen, onClose }) {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(EMPTY_RESULTS);
  const [loading, setLoading] = useState(false);

  const inputRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen || !mounted) return;

    const body = document.body;
    const scrollY = window.scrollY;
    const previousStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previouslyFocused = document.activeElement;

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);

      body.style.position = previousStyles.position;
      body.style.top = previousStyles.top;
      body.style.left = previousStyles.left;
      body.style.right = previousStyles.right;
      body.style.width = previousStyles.width;
      body.style.overflow = previousStyles.overflow;

      window.scrollTo(0, scrollY);

      document.removeEventListener("keydown", handleKeyDown);

      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, mounted, onClose]);

  useEffect(() => {
    const value = query.trim();

    setResults(EMPTY_RESULTS);
    setLoading(false);

    if (!isOpen || value.length < 2) return;

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `/api/search?q=${encodeURIComponent(value)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Search request failed");
        }

        const data = await response.json();

        if (controller.signal.aborted) return;

        setResults({
          products: Array.isArray(data.products) ? data.products : [],
          articles: Array.isArray(data.articles) ? data.articles : [],
          categories: Array.isArray(data.categories) ? data.categories : [],
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Search error:", error);

          setResults(EMPTY_RESULTS);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) return;

    setQuery("");
    setResults(EMPTY_RESULTS);
    setLoading(false);
  }, [isOpen]);

  const allItems = useMemo(
    () => [
      ...results.products.map(normalize.product),
      ...results.articles.map(normalize.article),
      ...results.categories.map(normalize.category),
    ],
    [results],
  );

  const totalResults = allItems.length;
  const hasQuery = query.trim().length > 0;
  const hasValidQuery = query.trim().length >= 2;
  const hasResults = totalResults > 0;

  const handleSubmit = (event) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    window.location.href = `/search?q=${encodeURIComponent(value)}`;
    onClose();
  };

  const handleTagClick = (tag) => {
    setQuery(tag);
    inputRef.current?.focus();
  };

  const handleOverlayMouseDown = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={handleOverlayMouseDown}
    >
      <section
        ref={dialogRef}
        className={styles.searchPanel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-title"
        dir="rtl"
      >
        <div className={styles.topBar}>
          <div className={styles.heading}>
            <span className={styles.breadcrumb}>تک شاپ / جستجو</span>
            <h2 id="search-title" className={styles.title}>
              چی می‌خوای پیدا کنی؟
            </h2>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="بستن جستجو"
          >
            <IoClose aria-hidden="true" />
          </button>
        </div>

        <form className={styles.searchBox} onSubmit={handleSubmit}>
          <IoSearchOutline
            className={styles.searchIcon}
            aria-hidden="true"
          />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="نام محصول، برند، مقاله یا دسته‌بندی..."
            className={styles.input}
            autoComplete="off"
            aria-label="عبارت مورد جستجو"
            aria-controls="search-results"
          />

          {query && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="پاک کردن جستجو"
            >
              <IoClose aria-hidden="true" />
            </button>
          )}
        </form>

        {!hasQuery && (
          <div className={styles.quickArea}>
            <div className={styles.sectionHeader}>
              <IoTimeOutline aria-hidden="true" />
              <span>جستجوهای پیشنهادی</span>
            </div>

            <div className={styles.tags}>
              {QUICK_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={styles.tag}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {hasQuery && (
          <div className={styles.resultsArea}>
            <div className={styles.resultsHeader}>
              <span>نتایج جستجو</span>

              <small>
                {loading
                  ? "در حال جستجو..."
                  : hasValidQuery
                    ? `${totalResults.toLocaleString("fa-IR")} مورد`
                    : "حداقل ۲ کاراکتر وارد کن"}
              </small>
            </div>

            {!hasValidQuery ? (
              <div className={styles.emptyState}>
                <strong>عبارت جستجو کوتاه است</strong>
                <p>برای جستجو حداقل دو کاراکتر وارد کن.</p>
              </div>
            ) : loading ? (
              <div className={styles.loadingState} role="status">
                <span className={styles.spinner} />
                در حال جستجو...
              </div>
            ) : hasResults ? (
              <div
                id="search-results"
                className={styles.resultsList}
                aria-live="polite"
              >
                {allItems.map((item) => (
                  <SearchResultItem
                    key={`${item.type}-${item.id}`}
                    item={item}
                    onSelect={onClose}
                  />
                ))}
              </div>
            ) : (
              <div className={styles.emptyState} role="status">
                <strong>نتیجه‌ای پیدا نشد</strong>
                <p>
                  عبارت دیگری را امتحان کن یا از کلمات کوتاه‌تر استفاده کن.
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    </div>,
    document.body,
  );
}
