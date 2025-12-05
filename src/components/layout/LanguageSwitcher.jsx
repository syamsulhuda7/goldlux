import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "id", label: "Bahasa Indonesia" },
  ];

  const switchLanguage = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="
          flex items-center gap-2
          lang-select
          hover:border-[var(--color-gold)]
          transition-all
        "
      >
        🌐
        <span className="uppercase font-medium">{i18n.language}</span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="
              absolute right-0 mt-2 w-44 z-50
              rounded-[var(--radius-soft)]
              overflow-hidden
              shadow-[var(--shadow-soft)]
              bg-[var(--bg-secondary)]
              border border-[var(--color-gold-light)]
            "
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => switchLanguage(lang.code)}
                className={`
                  w-full text-left px-4 py-3 text-sm
                  transition-all duration-150
                  hover:bg-[var(--color-gold-light)] hover:text-[var(--color-lux-black)]
                  ${
                    i18n.language === lang.code
                      ? "text-gold font-semibold"
                      : "text-[var(--text-main)]"
                  }
                `}
              >
                {lang.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
