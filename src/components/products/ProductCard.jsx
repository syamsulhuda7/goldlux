import { Fullscreen, Heart } from "lucide-react";

export default function ProductCard({
  product,
  wishlist,
  toggleWishlist,
  onOpen,
  onLightbox,
  onCompareToggle,
}) {
  const isWishlisted = Array.isArray(wishlist) && wishlist.includes(product.id);

  return (
    <div
      className="
        bg-card-primary 
        rounded-2xl 
        overflow-hidden 
        border border-[var(--accent-gold)]
        shadow-[0_0_18px_var(--accent-gold-glow)]
        hover:shadow-[0_0_28px_var(--accent-gold-glow)]
        transition-all 
        duration-300
      "
    >
      {/* IMAGE */}
      <div className="relative w-full h-56 md:h-64 overflow-hidden">
        <img
          src={product.images[1] || product.images[0]}
          alt={product.name}
          className="
            w-full h-full object-cover 
            transition-transform duration-500 
            hover:scale-110 cursor-pointer
          "
          onClick={() => onOpen(product)}
        />

        {/* LIGHTBOX BUTTON */}
        <button
          onClick={() => onLightbox(product.images[0])}
          className="
            absolute bottom-4 right-4 
            bg-white/80 dark:bg-black/60 
            hover:bg-white/90 dark:hover:bg-black
            p-2 rounded-full shadow-sm transition
            border border-[var(--accent-gold)] cursor-pointer
          "
        >
          <Fullscreen className="text-[var(--accent-gold)]" />
        </button>

        {/* WISHLIST BUTTON */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="
            absolute top-4 right-4 
            bg-white/80 dark:bg-black/60
            hover:bg-white/90 dark:hover:bg-black
            p-2 rounded-full shadow-md transition
            border border-[var(--accent-gold)] cursor-pointer
          "
        >
          <Heart
            className="w-5 h-5 transition-all"
            strokeWidth={1.7}
            color="var(--accent-gold)"
            fill={isWishlisted ? "var(--accent-gold)" : "transparent"}
          />
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-5 space-y-3">
        <h3
          className="
          font-primary 
          text-xl font-semibold 
          text-gold
        "
        >
          {product.name}
        </h3>

        <p className="text-[var(--text-soft)] text-sm line-clamp-2">
          {product.short}
        </p>

        <div
          className="
          text-[var(--accent-gold)] 
          font-primary text-lg font-semibold
        "
        >
          {product.price}
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => onOpen(product)}
            className="
              px-4 py-2 rounded-xl 
              border border-[var(--accent-gold)]
              text-[var(--accent-gold)]
              hover:bg-[var(--accent-gold)] 
              hover:text-white
              transition text-sm
              font-secondary cursor-pointer
            "
          >
            Preview
          </button>

          <button
            onClick={() => onCompareToggle(product)}
            className="
              px-4 py-2 rounded-xl 
              border border-[var(--accent-gold)]
              text-[var(--accent-gold)]
              hover:bg-[var(--accent-gold)] 
              hover:text-white
              transition text-sm
              font-secondary cursor-pointer
            "
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );
}
