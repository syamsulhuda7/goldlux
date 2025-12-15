import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import team1 from "../assets/images/teams/team_1.webp";
import team2 from "../assets/images/teams/team_2.webp";
import team3 from "../assets/images/teams/team_3.webp";
import team4 from "../assets/images/teams/team_4.webp";
import office_1 from "../assets/images/office/office_1.webp";
import office_2 from "../assets/images/office/office_2.webp";
import office_3 from "../assets/images/office/office_3.webp";
import office_4 from "../assets/images/office/office_4.webp";
import office_5 from "../assets/images/office/office_5.webp";
import office_6 from "../assets/images/office/office_6.webp";
import office_7 from "../assets/images/office/office_7.webp";

export default function About() {
  const { t } = useTranslation();

  const teamMembers = [
    {
      img: team4,
      name: t("about.team.1.name"),
      role: t("about.team.1.role"),
    },
    {
      img: team2,
      name: t("about.team.2.name"),
      role: t("about.team.2.role"),
    },
    {
      img: team3,
      name: t("about.team.3.name"),
      role: t("about.team.3.role"),
    },
    {
      img: team1,
      name: t("about.team.4.name"),
      role: t("about.team.4.role"),
    },
  ];

  const officePhotos = [
    office_1,
    office_2,
    office_3,
    office_4,
    office_5,
    office_6,
    office_7,
  ];

  return (
    <div className="pt-24 bg-[--bg-main] text-soft">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/about-bg.jpg')] bg-cover bg-center opacity-20"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-28 text-center">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-primary text-gold drop-shadow-lg"
          >
            {t("about.title")}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 text-lg max-w-3xl mx-auto text-soft/80 font-secondary"
          >
            {t("about.subtitle")}
          </motion.p>
        </div>
      </div>

      {/* COMPANY STORY */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto px-6 py-0 text-center"
        >
          <SectionTitle
            title={t("about.our_story")}
            subtitle={t("about.our_story_sub")}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-2xl p-10 shadow-soft"
        >
          <p className="leading-relaxed text-soft/90 font-secondary text-lg">
            {t("about.story_long")}
          </p>
        </motion.div>
      </div>

      {/* TIMELINE */}
      <div className="bg-[--bg-secondary] py-20 border-t border-[--accent-gold-dark]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title={t("about.history")}
            subtitle={t("about.history_sub")}
          />

          <div className="relative mt-14">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-[3px] bg-[--accent-gold]"></div>

            <div className="space-y-20">
              {[
                { year: "2017", text: t("about.timeline.2017") },
                { year: "2019", text: t("about.timeline.2019") },
                { year: "2021", text: t("about.timeline.2021") },
                { year: "2024", text: t("about.timeline.2024") },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  className={`flex ${
                    i % 2 === 0
                      ? "justify-start text-left"
                      : "justify-end text-right"
                  }`}
                >
                  <div className="w-5/12 bg-[--bg-main] border border-[--accent-gold] rounded-xl p-6 shadow-gold">
                    <h3 className="text-xl font-primary text-gold mb-2">
                      {item.year}
                    </h3>
                    <p className="text-soft font-secondary">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FACTS */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionTitle
          title={t("about.facts_title")}
          subtitle={t("about.facts_sub")}
        />

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mt-10">
          {[
            t("about.facts.01"),
            t("about.facts.02"),
            t("about.facts.03"),
            t("about.facts.04"),
          ].map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 border border-[--accent-gold-dark] rounded-xl bg-[--bg-secondary] shadow-soft hover:shadow-gold transition"
            >
              <h3 className="text-4xl font-primary text-gold mb-2">
                {i + 1 < 10 ? `0${i + 1}` : i + 1}
              </h3>
              <p className="font-secondary text-soft/90">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ============================= TEAM SHOWCASE (SWIPER) ============================= */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionTitle
          title={t("about.team_title")}
          subtitle={t("about.team_sub")}
        />

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation
          className="mt-12 team-swiper"
        >
          {teamMembers.map((member, i) => (
            <SwiperSlide key={i}>
              <motion.div
                initial={{ opacity: 0, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-[--bg-secondary] rounded-xl p-4 border border-[--accent-gold-dark]
                     shadow-soft hover:shadow-gold transition glow-gold cursor-pointer max-w-xl mx-auto"
              >
                <img
                  src={member.img}
                  className="rounded-lg h-56 w-full object-cover mb-4"
                  alt={member.name}
                />
                <h4 className="text-lg text-gold font-primary">
                  {member.name}
                </h4>
                <p className="text-soft/80 font-secondary text-sm">
                  {member.role}
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ============================= OFFICE SLIDER (SWIPER) ============================= */}
      <div className="bg-[--bg-secondary] py-20 border-t border-[--accent-gold-dark]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title={t("about.office_title")}
            subtitle={t("about.office_sub")}
          />

          <Swiper
            modules={[Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            navigation
            className="mt-12 office-swiper"
          >
            {officePhotos.map((img, i) => (
              <SwiperSlide className="py-6" key={i}>
                <motion.img
                  src={img}
                  alt="Office photo"
                  initial={{ opacity: 0, scale: 1 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="rounded-xl shadow-gold h-64 w-full object-cover glow-gold
                       hover:scale-[1.04] transition max-w-2xl mx-auto"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* CONTRIBUTIONS */}
      <div className="bg-[--bg-secondary] py-20 border-t border-[--accent-gold-dark]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title={t("about.contribution_title")}
            subtitle={t("about.contribution_sub")}
          />

          <div className="grid md:grid-cols-3 gap-10 mt-10">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-[--bg-main] border border-[--accent-gold] rounded-xl p-8 shadow-soft"
              >
                <h3 className="text-2xl font-primary text-gold mb-3">
                  {t(`about.contribution.${i}.title`)}
                </h3>
                <p className="font-secondary text-soft/90 leading-relaxed">
                  {t(`about.contribution.${i}.desc`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
