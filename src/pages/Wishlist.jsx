import React, { useMemo, useState } from "react";
import PRODUCTS from "../lib/data/products";
import ProductCard from "../components/products/ProductCard";
import ProductModal from "../components/products/ProductModal";
import useLocalStorage from "../hooks/useLocalStorage";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useLocalStorage("wishlist", []);
  const [open, setOpen] = useState(null);

  const items = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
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
            {items.map((p) => (
              <div key={p.id} className="group">
                {/* PRODUCT CARD */}
                <ProductCard
                  product={p}
                  onOpen={(pr) => setOpen(pr)}
                  onCompareToggle={() => {}}
                  onLightbox={() => {}}
                />

                {/* REMOVE BUTTON */}
                <div className="mt-3 flex">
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
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ProductModal
        product={open}
        open={!!open}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
