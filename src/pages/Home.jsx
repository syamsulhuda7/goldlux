import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import HeroCarousel from "../components/ui/HeroCarousel";
import gold1 from "../assets/images/14.webp";
import gold2 from "../assets/images/16.webp";
import gold3 from "../assets/images/20.webp";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="home text-light bg-dark">
      {/* ================= HERO SECTION (PARALLAX) ================= */}
      <section
        className="pt-28 pb-48 parallax"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1516637090014-cb1ab0d08fc7')",
          //   backdropFilter: "brightness(0.4)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-6 rounded-xl backdrop-blur-md"
          >
            <h1 className="font-primary text-5xl md:text-6xl text-gold mb-6 leading-tight drop-shadow-md">
              {t("home.heroTitle")}
            </h1>

            <p className="text-soft text-lg mb-8">{t("home.heroSubtitle")}</p>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.08 }}
                className="px-6 py-3 bg-gold text-dark font-semibold rounded-lg shadow-lg"
              >
                {t("home.shopNow")}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                className="px-6 py-3 border border-gold text-gold rounded-lg"
              >
                {t("home.exploreCollection")}
              </motion.button>
            </div>
          </motion.div>

          {/* Right Carousel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-dark/40 p-4 rounded-xl backdrop-blur-md">
              <HeroCarousel />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US (SOFT DARK) ================= */}
      <section className="py-28 bg-dark-soft">
        <div className="max-w-7xl mx-auto px-6 text-center mb-14">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-primary text-gold"
          >
            {t("home.whyChooseUs")}
          </motion.h2>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            { title: t("home.why1Title"), desc: t("home.why1Desc") },
            { title: t("home.why2Title"), desc: t("home.why2Desc") },
            { title: t("home.why3Title"), desc: t("home.why3Desc") },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-dark p-8 rounded-xl border border-gold/20 hover:border-gold transition shadow-soft"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="font-primary text-gold text-2xl mb-3">
                {item.title}
              </h3>
              <p className="text-soft text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS (PARALLAX) ================= */}
      <section className="py-32 relative overflow-hidden">
        {/* PARALLAX BACKGROUND */}
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e')",
          }}
        ></div>

        {/* DARK ELEGANT OVERLAY */}
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.75)] backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center mb-20">
          <div className="inline-block bg-dark/60 px-10 py-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.6)] border border-gold/20 backdrop-blur-lg">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-4xl font-primary text-gold"
            >
              {t("home.featuredProducts")}
            </motion.h2>
            <p className="text-gray-100 mt-4 max-w-2xl mx-auto leading-relaxed">
              {t("home.featuredDesc")}
            </p>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="relative group rounded-2xl overflow-hidden border border-gold/30 
      bg-dark/80 backdrop-blur-md 
      shadow-[0_0_30px_rgba(0,0,0,0.7)] hover:shadow-[0_0_40px_rgba(255,215,0,0.25)] 
      transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* IMAGE WITH STRONG DARK OVERLAY FOR READABILITY */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform transition-transform duration-700 
            group-hover:scale-110 group-hover:-translate-y-2"
                  style={{
                    backgroundImage: `${
                      i === 0
                        ? `url(${gold1}`
                        : i === 1
                        ? `url(${gold2}`
                        : `url(${gold3}`
                    })`,
                  }}
                ></div>

                {/* OVERLAY FOR BETTER CONTRAST */}
                <div
                  className="absolute inset-0 bg-linear-to-t 
          from-black/85 via-black/50 to-black/20 pointer-events-none"
                ></div>
              </div>

              {/* TEXT */}
              <div className="relative p-6 z-20">
                <h4 className="font-primary text-gold text-2xl drop-shadow-md">
                  {t("home.productName")} {i + 1}
                </h4>
                <p className="text-gray-100 text-sm mt-3 leading-relaxed drop-shadow-md">
                  {t("home.productShortDesc")}
                </p>
              </div>

              {/* BORDER GLOW */}
              <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 rounded-2xl transition duration-500"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= STATS SECTION (BLACK) ================= */}
      <section className="py-28 bg-white dark:bg-black">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 text-center gap-12">
          {[
            { number: "25+", label: t("home.statsYears") },
            { number: "10K+", label: t("home.statsCustomers") },
            { number: "500+", label: t("home.statsDesigns") },
            { number: "28", label: t("home.statsBranches") },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-primary text-gold text-5xl">{stat.number}</h3>
              <p className="text-soft mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIAL (GOLD DIM BACKGROUND) ================= */}
      <section className="py-28 bg-[#1d150a]">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl font-primary text-gold">
            {t("home.testimonialTitle")}
          </h2>
        </div>

        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              className="p-8 bg-dark rounded-xl border border-gold/20 hover:border-gold transition shadow-soft"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-200 italic">
                “{t("home.testimonialText")}”
              </p>
              <p className="text-gold font-primary mt-4">
                {t("home.testimonialName")} {i + 1}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CTA (PARALLAX + GRADIENT) ================= */}
      <section
        className="py-36 parallax text-center bg-gradient-to-b from-dark via-black/80 to-dark-soft"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1518544889289-b13cf56e0b80')",
        }}
      >
        <motion.h2
          className="font-primary text-4xl md:text-5xl text-gold drop-shadow-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {t("home.ctaTitle")}
        </motion.h2>

        <p className="text-soft mt-4 max-w-xl mx-auto">
          {t("home.ctaSubtitle")}
        </p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-8 px-8 py-3 bg-gold text-dark font-semibold rounded-xl shadow-soft"
        >
          {t("home.ctaButton")}
        </motion.button>
      </section>
    </div>
  );
}
