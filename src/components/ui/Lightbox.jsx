import React, { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ARViewer from "./ARViewer";

export default function Lightbox({ open, onClose, product }) {
  const [zoom, setZoom] = useState(false);
  const imgRef = useRef();

  console.log(product);

  if (!open) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
      >
        <div className="absolute inset-0 bg-black/80" onClick={onClose}></div>

        <motion.div
          initial={{ scale: 0.98 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.98 }}
          className="relative max-w-4xl w-full"
        >
          <div className="bg-(--bg-secondary) rounded-xl overflow-hidden shadow-xl">
            {/* <div className="p-3 flex justify-between items-center border-b border-gold/10">
              <div className="text-soft text-sm">Image Preview</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoom((z) => !z)}
                  className="px-3 py-1 border rounded text-soft"
                >
                  {zoom ? "Disable Zoom" : "Enable Zoom"}
                </button>
                </div>
                </div> */}

            {/* AR VIEWER */}
            {product?.ar && (
              <div className="relative p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-gold text-xl mb-6 font-primary font-semibold">
                    AR Preview
                  </h3>
                  <button
                    onClick={onClose}
                    className="absolute top-3 right-5 text-soft cursor-pointer hover:scale-[1.05] transition-all duration-150"
                  >
                    ✕
                  </button>
                </div>
                <ARViewer src={product.ar} />
              </div>
            )}
            {/* <div className="p-4">
              <div className="w-full h-[60vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  ref={imgRef}
                  src={src}
                  alt=""
                  className={`transition-transform duration-300 ${
                    zoom ? "cursor-grab" : "cursor-auto"
                  }`}
                  style={{
                    transform: zoom ? "scale(2)" : "scale(1)",
                  }}
                  onClick={(e) => {
                    // simple toggle zoom on click (already have button)
                    if (!zoom) return;
                    // implement simple pan start? (skipped full pan for brevity)
                  }}
                />
              </div>
            </div> */}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
