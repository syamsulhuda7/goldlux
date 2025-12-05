// src/pages/Products.jsx
import React, { useMemo, useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import PRODUCTS from "../lib/data/products";
import { useTranslation } from "react-i18next";
import ProductCard from "../components/products/ProductCard";
import ProductModal from "../components/products/ProductModal";
import useLocalStorage from "../hooks/useLocalStorage";
import CompareBar from "../components/products/CompareBar";
import CompareModal from "../components/products/CompareModal";
import Lightbox from "../components/ui/Lightbox";
import ARViewer from "../components/ui/ARViewer";

export default function ProductsPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [openProduct, setOpenProduct] = useState(null);
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const [compareIds, setCompareIds] = useLocalStorage("compare", []);
  const [compareOpen, setCompareOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000000]); // numeric in IDR
  const [sort, setSort] = useState("default");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(PRODUCTS.map((p) => p.category)));
    return ["All", ...cats];
  }, []);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((itemId) => itemId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  // helper to parse numeric price
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const digits = priceStr.replace(/[^\d]/g, "");
    return Number(digits) || 0;
  };

  // apply price filter & sort
  const filtered = useMemo(() => {
    let out = PRODUCTS.filter((p) => {
      const matchCat = cat === "All" || p.category === cat;
      const matchQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.short.toLowerCase().includes(query.toLowerCase());
      const price = parsePrice(p.price);
      const inPrice = price >= priceRange[0] && price <= priceRange[1];
      return matchCat && matchQuery && inPrice;
    });

    if (sort === "price-asc")
      out.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    if (sort === "price-desc")
      out.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    if (sort === "name-asc") out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") out.sort((a, b) => b.name.localeCompare(a.name));
    return out;
  }, [query, cat, priceRange, sort]);

  // compare toggle
  const onCompareToggle = (product) => {
    setCompareIds((prev) => {
      if (prev.includes(product.id))
        return prev.filter((id) => id !== product.id);
      if (prev.length >= 3) {
        alert("Max 3 items to compare");
        return prev;
      }
      return [...prev, product.id];
    });
  };

  // derive compare items
  const compareItems = useMemo(
    () => PRODUCTS.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  return (
    <div className="pt-40 pb-24">
      <SectionTitle
        className="text-soft"
        title={t("products.title") || "Our Products"}
        subtitle={t("products.subtitle") || "Finest gold jewelry collection"}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="lang-select"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                t("products.searchPlaceholder") || "Search products..."
              }
              className="form-input ml-2"
            />
            {/* <input
              type="number"
              value={priceRange[0]}
              onChange={(e) =>
                setPriceRange([Number(e.target.value || 0), priceRange[1]])
              }
              className="form-input"
            />
            <input
              type="number"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([
                  priceRange[0],
                  Number(e.target.value || 100000000),
                ])
              }
              className="form-input"
            /> */}
          </div>

          <div className="flex items-center gap-3">
            <div className="text-soft text-sm">
              {filtered.length} {t("products.results") || "results"}
            </div>
            <button
              onClick={() => {
                setCat("All");
                setQuery("");
              }}
              className="px-3 py-2 border border-gold rounded-md text-gold"
            >
              {t("products.reset") || "Reset"}
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map((p) => (
            // ONLY the section to fix
            <ProductCard
              key={p.id}
              product={p}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              onOpen={(product) => setOpenProduct(product)}
              onLightbox={(src) => {
                setLightboxSrc(src);
                setLightboxOpen(true);
              }}
              onCompareToggle={onCompareToggle}
            />
          ))}
        </div>
      </div>

      <ProductModal
        product={openProduct}
        open={!!openProduct}
        onClose={() => setOpenProduct(null)}
      />

      <CompareBar
        items={compareItems}
        onRemove={(id) => setCompareIds((prev) => prev.filter((x) => x !== id))}
        onCompare={() => setCompareOpen(true)}
      />

      <CompareModal
        items={compareItems}
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
      />

      <Lightbox
        src={lightboxSrc}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
