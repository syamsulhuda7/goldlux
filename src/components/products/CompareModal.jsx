import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CompareModal({ items, open, onClose }) {
  if (!open) return null;
  const keys = Array.from(
    new Set(items.flatMap((it) => Object.keys(it.specs || {})))
  );
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center p-6"
      >
        <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>

        <motion.div
          initial={{ y: 20 }}
          animate={{ y: 0 }}
          exit={{ y: 20 }}
          className="relative w-full max-w-5xl bg-[var(--bg-secondary)] dark:bg-[var(--bg-secondary)] rounded-2xl shadow-xl overflow-auto"
        >
          <div className="p-4 border-b border-gold/10 flex justify-between items-center">
            <h3 className="font-primary text-lg text-gold">Compare Products</h3>
            <button onClick={onClose} className="text-soft">
              ✕
            </button>
          </div>

          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr>
                    <th className="text-left p-3"></th>
                    {items.map((it) => (
                      <th key={it.id} className="p-3 text-left">
                        <div className="flex items-center gap-3">
                          <img
                            className="w-14 h-14 object-cover rounded-md"
                            src={it.images[0]}
                          />
                          <div>
                            <div className="text-gold font-semibold">
                              {it.name}
                            </div>
                            <div className="text-soft text-sm">{it.price}</div>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t border-gold/10">
                    <td className="p-3 font-medium">Category</td>
                    {items.map((it) => (
                      <td className="p-3">{it.category}</td>
                    ))}
                  </tr>

                  {keys.map((k) => (
                    <tr key={k} className="border-t border-gold/10">
                      <td className="p-3 font-medium capitalize">{k}</td>
                      {items.map((it) => (
                        <td className="p-3">
                          {(it.specs && it.specs[k]) || "-"}
                        </td>
                      ))}
                    </tr>
                  ))}

                  <tr className="border-t border-gold/10">
                    <td className="p-3"></td>
                    {items.map((it) => (
                      <td key={it.id} className="p-3">
                        <a
                          href={`https://wa.me/628123456789?text=I%20want%20to%20buy%20${encodeURIComponent(
                            it.name
                          )}`}
                          className="btn-gold inline-block px-3 py-2 rounded-md"
                        >
                          Contact Sales
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
