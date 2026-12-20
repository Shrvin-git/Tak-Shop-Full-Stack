import SortProduct from "@/components/modules/products/SortProduct";
import Filtering from "@/components/templates/filtering/Filtering";
import styles from "@/styles/category/category.module.css";
import ProductList from "@/components/modules/category/ProductList";

const PAGE_SIZE = 20;

const normalize = (value) =>
  String(value ?? "")
    .toLowerCase()
    .replace(/gb|tb|ssd|hdd|inch|inches|اینچ/gi, "")
    .replace(/\s+/g, "")
    .trim();

export default async function Page({ searchParams }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/product`, {
    cache: "no-store",
  });

  const data = await res.json();
  let filteredProducts = data.allProduct || [];

  const minPrice = searchParams.minPrice ? Number(searchParams.minPrice) : null;
  const maxPriceParam = searchParams.maxPrice ?? searchParams.price;
  const maxPrice = maxPriceParam ? Number(maxPriceParam) : null;

  if (minPrice || maxPrice) {
    filteredProducts = filteredProducts.filter((product) => {
      const price = Number(product.price);
      if (!price || Number.isNaN(price)) return false;
      if (minPrice && price < minPrice) return false;
      if (maxPrice && price > maxPrice) return false;
      return true;
    });
  }

  Object.entries(searchParams).forEach(([key, value]) => {
    if (
      key === "minPrice" ||
      key === "maxPrice" ||
      key === "price" ||
      key === "page"
    )
      return;

    const values = (Array.isArray(value) ? value : [value]).map(normalize);

    filteredProducts = filteredProducts.filter((product) => {
      if (key === "category") {
        const slug = normalize(product.category?.slug ?? "");
        const title = normalize(product.category?.title ?? "");
        return values.includes(slug) || values.includes(title);
      }

      let productValue = product[key];

      if (productValue == null && product.attributes) {
        productValue = product.attributes.find((a) => a.name === key)?.value;
      }

      if (productValue == null) return false;

      if (Array.isArray(productValue)) {
        return productValue.some((p) => values.includes(normalize(p)));
      }

      return values.includes(normalize(productValue));
    });
  });

  return (
    <div className={styles.main}>
      <div className="container">
        <div className={styles["all-labtop-wrapper"]}>
          <Filtering />

          <div className={styles["all-products-left"]}>
            <SortProduct />
            <ProductList products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}
