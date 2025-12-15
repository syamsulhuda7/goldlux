import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import { useTranslation } from "react-i18next";

export default function Careers() {
  const { t } = useTranslation();

  return (
    <div className="pt-24 bg-[--bg-main] text-soft">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/careers-bg.jpg')] bg-cover bg-center opacity-20"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-primary text-gold drop-shadow-lg"
          >
            {t("careers.title")}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 text-lg max-w-3xl mx-auto text-soft/80 font-secondary"
          >
            {t("careers.subtitle")}
          </motion.p>
        </div>
      </div>

      {/* WHY JOIN US */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto px-6 py-0 text-center"
        >
          <SectionTitle
            title={t("careers.why_title")}
            subtitle={t("careers.why_sub")}
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {["1", "2", "3"].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-xl p-8 shadow-soft hover:shadow-gold transition"
            >
              <h3 className="text-2xl font-primary text-gold mb-3">
                {t(`careers.why.${i}.title`)}
              </h3>
              <p className="font-secondary text-soft/90 leading-relaxed">
                {t(`careers.why.${i}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* OPEN POSITIONS */}
      <div className="bg-[--bg-secondary] border-t border-[--accent-gold-dark] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title={t("careers.positions_title")}
            subtitle={t("careers.positions_sub")}
          />

          <div className="space-y-10 mt-12">
            {["designer", "artisan", "marketing", "logistics"].map(
              (role, i) => (
                <motion.div
                  key={role}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-[--bg-main] border border-[--accent-gold] rounded-xl p-8 shadow-soft"
                >
                  <h3 className="text-3xl font-primary text-gold mb-2">
                    {t(`careers.positions.${role}.title`)}
                  </h3>

                  <p className="text-soft/90 font-secondary mb-4">
                    {t(`careers.positions.${role}.desc`)}
                  </p>

                  {/* TAGS */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {t(`careers.positions.${role}.tags`, {
                      returnObjects: true,
                    }).map((tag) => (
                      <span
                        key={tag}
                        className="text-sm border border-[--accent-gold-dark] px-3 py-1 rounded-full text-[--accent-gold]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* APPLY BUTTON */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="
                    mt-6 px-5 py-2 rounded-md font-secondary
                    border border-[--accent-gold]
                    text-[--accent-gold] 
                    hover:bg-[--accent-gold] hover:text-[--color-lux-black]
                    transition shadow-sm hover:shadow-gold
                  "
                  >
                    {t("careers.apply_button")}
                  </motion.button>
                </motion.div>
              )
            )}
          </div>
        </div>
      </div>

      {/* CULTURE SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionTitle
          title={t("careers.culture_title")}
          subtitle={t("careers.culture_sub")}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-2xl p-10 shadow-soft"
        >
          <p className="leading-relaxed text-soft/90 font-secondary text-lg">
            {t("careers.culture_text")}
          </p>
        </motion.div>
      </div>

      {/* CTA JOIN */}
      <div className="text-center py-20 bg-[--bg-main] border-t border-[--accent-gold-dark]">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-primary text-gold"
        >
          {t("careers.join_title")}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-soft/80 mt-4 max-w-2xl mx-auto font-secondary"
        >
          {t("careers.join_sub")}
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.06 }}
          className="mt-8 px-7 py-3 rounded-lg border border-[--accent-gold] text-[--accent-gold] font-secondary hover:bg-[--accent-gold] hover:text-[--color-lux-black] shadow-soft hover:shadow-gold transition"
        >
          {t("careers.join_button")}
        </motion.button>
      </div>
    </div>
  );
}
