import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import img4 from "../../assets/images/4.webp";
import img19 from "../../assets/images/19.webp";
import img23 from "../../assets/images/23.webp";
import img7 from "../../assets/images/7.webp";
import img10 from "../../assets/images/10.webp";
import img11 from "../../assets/images/11.webp";

const imagesLight = [img7, img10, img11];
const imagesDark = [img4, img19, img23];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );

  // Deteksi perubahan theme
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
      setIndex(0); // reset slide saat tema berubah
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const activeImages = isDark ? imagesDark : imagesLight;

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [activeImages.length]);

  return (
    <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-soft border border-gold/20">
      {activeImages.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === i ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute w-full h-full top-0 left-0"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {activeImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              index === i ? "bg-gold" : "bg-gold/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
