import { useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import { Fullscreen } from "lucide-react";

export default function Gallery() {
  const [viewImage, setViewImage] = useState(null);

  const IMAGES = [
    "/gallery/g1.jpg",
    "/gallery/g2.jpg",
    "/gallery/g3.jpg",
    "/gallery/g4.jpg",
    "/gallery/g5.jpg",
    "/gallery/g6.jpg",
    "/gallery/g7.jpg",
    "/gallery/g8.jpg",
    "/gallery/g9.jpg",
    "/gallery/g10.jpg",
  ];

  return (
    <div className="pt-24 pb-32 bg-[--bg-main] min-h-screen">
      {/* TITLE */}
      <SectionTitle
        title="Galeri"
        subtitle="Karya terbaik kami — Our Finest Creations"
      />

      {/* GOLD DIVIDER */}
      <div className="w-32 h-1 mx-auto mt-4 mb-12 bg-gradient-to-r from-[--accent-gold-light] via-[--accent-gold] to-[--accent-gold-dark] rounded-full shadow-gold" />

      {/* IMAGE GRID */}
      <div
        className="
          max-w-7xl mx-auto px-6 
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          gap-6 md:gap-8
        "
      >
        {IMAGES.map((src, i) => (
          <div
            key={i}
            className="
              group relative overflow-hidden 
              rounded-2xl shadow-soft 
              border border-[--accent-gold-dark]/50 
              transition-all duration-500
              hover:shadow-gold hover:-translate-y-1
            "
          >
            {/* IMAGE */}
            <img
              src={src}
              alt="Gallery item"
              className="
                w-full h-64 object-cover 
                transition-transform duration-700 
                group-hover:scale-110
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute inset-0 bg-black/0 
                group-hover:bg-black/40 
                transition-all duration-500
                flex items-center justify-center
              "
            >
              <button
                onClick={() => setViewImage(src)}
                className="
                  opacity-0 group-hover:opacity-100 
                  transition-all duration-500 
                  bg-white/70 dark:bg-black/70 
                  p-3 rounded-full shadow-lg 
                  hover:bg-white dark:hover:bg-black
                "
              >
                <Fullscreen className="text-[--accent-gold] w-6 h-6" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MULTILANGUAGE CAPTION */}
      <div className="max-w-4xl mx-auto px-6 mt-16 text-center">
        <h3 className="text-2xl font-primary text-gold mb-4">
          Cerita di Balik Setiap Detil — The Story Behind Every Detail
        </h3>

        <p className="text-[--text-soft] text-lg leading-relaxed">
          Kami percaya bahwa setiap karya memiliki jiwanya sendiri. Dari proses
          desain hingga penyelesaian akhir, setiap langkah dikerjakan dengan
          ketelitian dan dedikasi.
          <br />
          <span className="text-gold font-medium">
            — We believe every creation carries its own soul.
          </span>
          <br />
          From design concept to final finishing, each step is crafted with
          precision and passion.
        </p>
      </div>

      {/* EXTRA SECTION — OPTIONAL */}
      <div className="max-w-6xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-12">
        <div
          className="
            bg-[--bg-secondary] border border-[--accent-gold-dark] 
            rounded-2xl p-8 shadow-soft hover:shadow-gold 
            transition-all duration-500
          "
        >
          <h4 className="text-2xl font-primary text-gold mb-4">
            Premium Craftsmanship
          </h4>
          <p className="text-[--text-soft] leading-relaxed">
            Setiap produk kami dibuat dengan standar kualitas tinggi menggunakan
            material terbaik untuk memberikan kesan mewah dan tahan lama.
            <br />
            <span className="italic text-gold">
              Each product is crafted with high standards using premium
              materials for a luxurious and durable finish.
            </span>
          </p>
        </div>

        <div
          className="
            bg-[--bg-secondary] border border-[--accent-gold-dark] 
            rounded-2xl p-8 shadow-soft hover:shadow-gold 
            transition-all duration-500
          "
        >
          <h4 className="text-2xl font-primary text-gold mb-4">
            Tim dengan Keahlian Tinggi
          </h4>
          <p className="text-[--text-soft] leading-relaxed">
            Tim profesional kami memastikan setiap detail memenuhi standar
            excellence dan estetika modern.
            <br />
            <span className="italic text-gold">
              Our expert team guarantees that every detail meets modern
              aesthetics and luxury standards.
            </span>
          </p>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {viewImage && (
        <div
          className="
            fixed inset-0 bg-black/80 z-50 
            flex items-center justify-center 
            p-6 animate-fadeIn
          "
          onClick={() => setViewImage(null)}
        >
          <img
            src={viewImage}
            alt="Preview"
            className="max-w-4xl w-full rounded-xl shadow-gold"
          />
        </div>
      )}
    </div>
  );
}
