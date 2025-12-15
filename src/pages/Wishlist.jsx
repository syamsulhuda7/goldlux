import React, { useMemo, useState } from "react";
import PRODUCTS from "../lib/data/products";
import ProductCard from "../components/products/ProductCard";
import ProductModal from "../components/products/ProductModal";
import useLocalStorage from "../hooks/useLocalStorage";
import CompareBar from "../components/products/CompareBar";
import CompareModal from "../components/products/CompareModal";
import Lightbox from "../components/ui/Lightbox";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const [compareList, setCompareList] = useLocalStorage("compareList", []);
  const [openProduct, setOpenProduct] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [open, setOpen] = useState(null);
  const [compareIds, setCompareIds] = useLocalStorage("compare", []);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((itemId) => itemId !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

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

  const remove = (id) => {
    setWishlist((w) => w.filter((x) => x !== id));
  };

  return (
    <div className="pt-28 pb-24 bg-[--bg-main] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        {/* PAGE TITLE */}
        <h2 className="text-4xl font-primary font-medium text-gold mb-8 tracking-wide">
          Koleksi Favorit
        </h2>

        {/* EMPTY STATE */}
        {items.length === 0 ? (
          <div className="border border-[--accent-gold-dark] text-soft rounded-lg p-10 text-center bg-[--bg-secondary] shadow-soft">
            Wishlist kamu masih kosong.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
            {items.map((p, index) => (
              <div key={p.id} className="group">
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

                {/* REMOVE BUTTON */}
                {/* <div className="mt-3 flex">
                  <button
                    onClick={() => remove(p.id)}
                    className="
                      px-4 py-2 
                      rounded-md 
                      border border-[--accent-gold-dark] 
                      text-[--accent-gold] 
                      font-secondary 
                      text-sm 
                      transition 
                      hover:bg-[--accent-gold] hover:text-[--color-lux-black]
                      shadow-sm hover:shadow-gold
                    "
                  >
                    Hapus dari Favorit
                  </button>
                </div> */}
              </div>
            ))}
          </div>
        )}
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
        product={lightboxSrc}
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
