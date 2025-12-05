import React from "react";
import { motion } from "framer-motion";

export default function CompareBar({ items, onRemove, onCompare }) {
  if (!items || items.length === 0) return null;
  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-4xl w-full px-4"
    >
      <div className="bg-dark/90 border border-gold/20 backdrop-blur-md rounded-full p-3 flex items-center gap-4 shadow-lg">
        <div className="flex items-center gap-3 overflow-x-auto">
          {items.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-3 bg-dark-soft rounded-full px-3 py-1"
            >
              <img
                src={p.images[0]}
                className="w-10 h-10 object-cover rounded-full"
              />
              <div className="text-sm">
                <div className="text-gold font-medium">{p.name}</div>
                <div className="text-soft text-xs">{p.price}</div>
              </div>
              <button onClick={() => onRemove(p.id)} className="text-soft ml-2">
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button
            onClick={() => onCompare()}
            className="btn-gold px-4 py-2 rounded-full"
          >
            Compare ({items.length})
          </button>
        </div>
      </div>
    </motion.div>
  );
}
