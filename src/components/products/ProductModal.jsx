// src/components/products/ProductModal.jsx
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ARViewer from "../ui/ARViewer";
import { useTranslation } from "react-i18next";

export default function ProductModal({ product, open, onClose }) {
  const { t } = useTranslation();
  if (!product) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden 
            bg-[var(--bg-secondary)] border border-gold/30 shadow-[0_0_45px_rgba(0,0,0,0.3)]"
          >
            <div className="grid md:grid-cols-2">
              {/* LEFT: IMAGE SLIDER */}
              <div className="p-4">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  className="rounded-xl overflow-hidden border border-gold/20 shadow-xl"
                >
                  {product.images.map((src, idx) => (
                    <SwiperSlide key={idx}>
                      <img src={src} className="w-full h-96 object-cover" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* RIGHT: DETAILS */}
              <div className="p-6">
                {/* HEADER */}
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-primary text-gold">
                      {product.name}
                    </h2>
                    <div className="text-soft mt-1">{product.category}</div>
                  </div>
                  <button
                    className="text-soft text-3xl hover:text-gold"
                    onClick={onClose}
                  >
                    ✕
                  </button>
                </div>

                <p className="text-soft mt-4 leading-relaxed">
                  {product.short}
                </p>

                {/* SPECS */}
                <div className="mt-6">
                  <h4 className="font-primary text-gold mb-3 text-xl">
                    {t("products.specifications")}
                  </h4>

                  <ul className="text-soft text-sm space-y-2">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <li
                        key={key}
                        className="flex justify-between border-b border-gold/20 pb-1"
                      >
                        <span className="opacity-70 capitalize">{key}</span>
                        <span className="font-medium">{val}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BUTTONS */}
                <div className="mt-6 flex gap-3">
                  <a
                    href={`https://wa.me/628123456789?text=Halo,%20saya%20ingin%20bertanya%20tentang%20${encodeURIComponent(
                      product.name
                    )}`}
                    className="btn-gold"
                  >
                    {t("products.contactSales")}
                  </a>

                  <button
                    onClick={() => alert("Downloading brochure…")}
                    className="px-4 py-2 border border-gold rounded-lg text-gold hover:bg-gold/10"
                  >
                    {t("products.downloadBrochure")}
                  </button>
                </div>
              </div>
            </div>

            {/* AR VIEWER */}
            {product.ar && (
              <div className="p-6 border-t border-gold/20">
                <h3 className="text-gold text-xl mb-2 font-primary">
                  AR Preview
                </h3>
                <ARViewer src={product.ar} />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
