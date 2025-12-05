import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3",
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?1",
  "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?2",
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-80 md:h-96 rounded-xl overflow-hidden shadow-soft border border-gold/20">
      {images.map((img, i) => (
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
        {images.map((_, i) => (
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
