import React, { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Lightbox({ src, open, onClose }) {
  const [zoom, setZoom] = useState(false);
  const imgRef = useRef();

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
          <div className="bg-[var(--bg-secondary)] rounded-xl overflow-hidden shadow-xl">
            <div className="p-3 flex justify-between items-center border-b border-gold/10">
              <div className="text-soft text-sm">Image Preview</div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoom((z) => !z)}
                  className="px-3 py-1 border rounded text-soft"
                >
                  {zoom ? "Disable Zoom" : "Enable Zoom"}
                </button>
                <button onClick={onClose} className="text-soft">
                  ✕
                </button>
              </div>
            </div>

            <div className="p-4">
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
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
