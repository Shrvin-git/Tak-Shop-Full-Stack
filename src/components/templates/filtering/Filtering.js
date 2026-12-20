"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiChevronDown, FiFilter, FiX } from "react-icons/fi";
import Loading from "@/app/loading";
import styles from "./filtering.module.css";

const normalizeValue = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/gb|tb|ssd|hdd|inch|inches|اینچ/gi, "")
    .replace(/\s+/g, "")
    .trim();

const formatPrice = (value) => Number(value || 0).toLocaleString("fa-IR");
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const parseDigits = (raw) => {
  const digits = String(raw).replace(/[^\d]/g, "");
  return digits === "" ? null : Number(digits);
};

function Filtering({ categoryName }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openAccordions, setOpenAccordions] = useState({});
  const [draftRange, setDraftRange] = useState(null);
  const [textRange, setTextRange] = useState(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false); // کنترل باز و بسته شدن در موبایل
  const committedRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const fetchFilters = async () => {
      setIsLoading(true);
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/product"),
        ]);
        if (!catRes.ok) throw new Error(`HTTP Error: ${catRes.status}`);

        const { allCategories = [] } = await catRes.json();
        const { allProduct = [] } = prodRes.ok ? await prodRes.json() : {};

        if (!isMounted) return;
        setAllProducts(allProduct);

        if (!categoryName) {
          setFilters([
            {
              name: "category",
              label: "دسته‌بندی",
              type: "checkbox",
              options: allCategories.map((c) => c.slug),
              labels: Object.fromEntries(
                allCategories.map((c) => [c.slug, c.title]),
              ),
            },
            {
              name: "brand",
              label: "برند",
              type: "checkbox",
              options: [
                ...new Set(
                  allCategories.flatMap(
                    (c) =>
                      c.filters?.find((f) => f.name === "brand")?.options ?? [],
                  ),
                ),
              ],
            },
            { name: "price", label: "محدوده قیمت", type: "range" },
          ]);
        } else {
          const matched =
            allCategories.find((item) => item.slug === categoryName) ?? null;
          setFilters(
            (matched?.filters ?? []).map((f) =>
              f.type === "range" ? { ...f, name: "price" } : f,
            ),
          );
        }
      } catch (error) {
        console.error("Filtering Error:", error);
        if (isMounted) setFilters([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchFilters();
    return () => {
      isMounted = false;
    };
  }, [categoryName]);

  const selectedCategories = useMemo(
    () => searchParams.getAll("category").map(normalizeValue),
    [searchParams],
  );

  const priceBounds = useMemo(() => {
    const pool = categoryName
      ? allProducts.filter(
          (p) =>
            normalizeValue(p.category?.slug) === normalizeValue(categoryName),
        )
      : selectedCategories.length
        ? allProducts.filter((p) =>
            selectedCategories.includes(normalizeValue(p.category?.slug)),
          )
        : allProducts;
    const prices = pool
      .map((p) => Number(p.price))
      .filter((p) => Number.isFinite(p) && p > 0);
    return prices.length
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : { min: 0, max: 0 };
  }, [allProducts, categoryName, selectedCategories]);

  const urlMin = Number(searchParams.get("minPrice") ?? NaN);
  const urlMax = Number(
    searchParams.get("maxPrice") ?? searchParams.get("price") ?? NaN,
  );

  const committed = useMemo(() => {
    const { min, max } = priceBounds;
    if (!max) return { min: 0, max: 0 };
    const lo =
      Number.isFinite(urlMin) && urlMin > min ? clamp(urlMin, min, max) : min;
    const hi =
      Number.isFinite(urlMax) && urlMax > 0 && urlMax < max
        ? clamp(urlMax, min, max)
        : max;
    return lo > hi ? { min, max } : { min: lo, max: hi };
  }, [urlMin, urlMax, priceBounds]);

  useEffect(() => {
    if (
      draftRange &&
      draftRange.min === committed.min &&
      draftRange.max === committed.max
    ) {
      setDraftRange(null);
      setTextRange(null);
    }
  }, [committed, draftRange]);

  useEffect(() => {
    setDraftRange(null);
    setTextRange(null);
  }, [categoryName, selectedCategories.join(",")]);

  const range = draftRange ?? committed;

  const step = useMemo(() => {
    const span = priceBounds.max - priceBounds.min;
    return span > 0 ? Math.max(100000, Math.round(span / 100)) : 100000;
  }, [priceBounds]);

  const hasPriceFilter =
    committed.min > priceBounds.min || committed.max < priceBounds.max;

  const toggleAccordion = (name) =>
    setOpenAccordions((prev) => ({ ...prev, [name]: !prev[name] }));

  const pushParams = (mutate) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  const updateQuery = (name, rawValue, type) => {
    const value = normalizeValue(rawValue);
    pushParams((params) => {
      if (type === "checkbox") {
        const existing = params.getAll(name);
        const next = existing.includes(value)
          ? existing.filter((v) => v !== value)
          : [...existing, value];
        params.delete(name);
        next.forEach((v) => params.append(name, v));
      } else if (!value) {
        params.delete(name);
      } else {
        params.set(name, value);
      }
    });
  };

  const normalizeRange = (next) => {
    let min = clamp(Number(next.min) || 0, priceBounds.min, priceBounds.max);
    let max = clamp(Number(next.max) || 0, priceBounds.min, priceBounds.max);
    if (min > max) [min, max] = [max, min];
    return { min, max };
  };

  const applyPriceRange = (input) => {
    if (!priceBounds.max) return;
    const next = normalizeRange(input);
    const key = `${next.min}-${next.max}`;
    if (committedRef.current === key) return;
    committedRef.current = key;

    pushParams((params) => {
      params.delete("price");
      if (next.min <= priceBounds.min) params.delete("minPrice");
      else params.set("minPrice", String(next.min));
      if (next.max >= priceBounds.max) params.delete("maxPrice");
      else params.set("maxPrice", String(next.max));
    });
  };

  const setThumb = (key, raw) => {
    const value = clamp(Number(raw), priceBounds.min, priceBounds.max);
    setDraftRange((prev) =>
      normalizeRange({ ...(prev ?? committed), [key]: value }),
    );
    setTextRange(null);
  };

  const commitThumb = (key, raw) => {
    const next = normalizeRange({
      ...(draftRange ?? committed),
      [key]: Number(raw),
    });
    setDraftRange(next);
    applyPriceRange(next);
  };

  const setText = (key, raw) => {
    const digits = String(raw).replace(/[^\d]/g, "");
    setTextRange((prev) => ({
      ...(prev ?? { min: formatPrice(range.min), max: formatPrice(range.max) }),
      [key]: digits,
    }));
  };

  const commitText = () => {
    if (!textRange) return;
    const min = parseDigits(textRange.min) ?? draftRange?.min ?? committed.min;
    const max = parseDigits(textRange.max) ?? draftRange?.max ?? committed.max;
    const next = normalizeRange({ min, max });
    setDraftRange(next);
    applyPriceRange(next);
    setTextRange(null);
  };

  const renderFilterContent = (filter) => {
    if (filter.type === "checkbox") {
      const selected = searchParams.getAll(filter.name);
      return (
        <ul className={styles["accordion-items-ul"]}>
          {filter.options?.map((option) => {
            const normalizedOption = normalizeValue(option);
            return (
              <li key={normalizedOption || option}>
                <label>
                  <input
                    type="checkbox"
                    checked={selected.includes(normalizedOption)}
                    onChange={() =>
                      updateQuery(filter.name, option, "checkbox")
                    }
                  />
                  {filter.labels?.[option] ?? option}
                </label>
              </li>
            );
          })}
        </ul>
      );
    }

    if (filter.type === "range") {
      const { min: boundMin, max: boundMax } = priceBounds;
      const span = boundMax - boundMin || 1;
      const leftPct = ((Number(range.min) - boundMin) / span) * 100;
      const widthPct = ((Number(range.max) - Number(range.min)) / span) * 100;
      const disabled = !boundMax;
      const minOnTop = Number(range.min) > boundMin + span * 0.5;

      return (
        <div className={styles["range-wrapper"]}>
          <div className={styles["range-track"]} dir="ltr">
            <div
              className={styles["range-fill"]}
              style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
            />
            <input
              type="range"
              className={styles["range-input"]}
              style={{ zIndex: minOnTop ? 6 : 4 }}
              min={boundMin}
              max={boundMax}
              step={step}
              value={Number(range.min) || boundMin}
              disabled={disabled}
              onChange={(e) => setThumb("min", e.target.value)}
              onPointerUp={(e) => commitThumb("min", e.target.value)}
              onTouchEnd={(e) => commitThumb("min", e.target.value)}
            />
            <input
              type="range"
              className={styles["range-input"]}
              style={{ zIndex: minOnTop ? 4 : 6 }}
              min={boundMin}
              max={boundMax}
              step={step}
              value={Number(range.max) || boundMax}
              disabled={disabled}
              onChange={(e) => setThumb("max", e.target.value)}
              onPointerUp={(e) => commitThumb("max", e.target.value)}
              onTouchEnd={(e) => commitThumb("max", e.target.value)}
            />
          </div>

          <div className={styles["range-bounds"]}>
            <span>از {formatPrice(boundMin)} تومان</span>
            <span>تا {formatPrice(boundMax)} تومان</span>
          </div>

          <div className={styles["range-fields"]}>
            <label>
              <span>حداقل</span>
              <input
                type="text"
                inputMode="numeric"
                dir="ltr"
                value={textRange?.min ?? formatPrice(range.min)}
                disabled={disabled}
                onChange={(e) => setText("min", e.target.value)}
                onBlur={commitText}
              />
            </label>
            <label>
              <span>حداکثر</span>
              <input
                type="text"
                inputMode="numeric"
                dir="ltr"
                value={textRange?.max ?? formatPrice(range.max)}
                disabled={disabled}
                onChange={(e) => setText("max", e.target.value)}
                onBlur={commitText}
              />
            </label>
          </div>

          {hasPriceFilter && (
            <div className={styles["range-actions"]}>
              <button
                type="button"
                className={styles["range-clear"]}
                onClick={() =>
                  pushParams((p) => {
                    p.delete("minPrice");
                    p.delete("maxPrice");
                    p.delete("price");
                  })
                }
              >
                حذف فیلتر قیمت
              </button>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  if (isLoading) return null;
  if (!filters.length) return null;

  return (
    <>
      {/* دکمه فیلتر موبایل (مشابه دیجی‌کالا) */}
      <button
        type="button"
        className={styles["mobile-filter-trigger"]}
        onClick={() => setIsMobileOpen(true)}
      >
        <FiFilter />
        <span>فیلترها</span>
      </button>

      {/* لایه پشت دراور در موبایل */}
      {isMobileOpen && (
        <div
          className={styles["mobile-backdrop"]}
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <div
        className={`${styles["products-filter"]} ${
          isMobileOpen ? styles["mobile-open"] : ""
        } ${isPending ? styles["pending"] : ""}`}
      >
        <div className={styles["mobile-header"]}>
          <h3>فیلترها</h3>
          <button
            type="button"
            className={styles["close-btn"]}
            onClick={() => setIsMobileOpen(false)}
          >
            <FiX />
          </button>
        </div>

        {filters.map((filter) => {
          const isOpen = Boolean(openAccordions[filter.name]);
          return (
            <div key={filter.name} className={styles["accordion-item"]}>
              <button
                type="button"
                className={styles["accordion-toggle"]}
                onClick={() => toggleAccordion(filter.name)}
              >
                <span className={styles["accordion_title"]}>
                  {filter.label}
                </span>
                <FiChevronDown
                  className={`${styles["arrow"]} ${
                    isOpen ? styles["open"] : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className={styles["accordion-panel"]}>
                  {renderFilterContent(filter)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Filtering;
