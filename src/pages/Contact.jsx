import { motion } from "framer-motion";
import SectionTitle from "../components/ui/SectionTitle";
import ContactForm from "../components/forms/ContactForm";
import { useTranslation } from "react-i18next";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaMapPin,
} from "react-icons/fa";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import ReactDOMServer from "react-dom/server";

const goldIcon = L.divIcon({
  html: ReactDOMServer.renderToString(
    <FaMapPin
      style={{
        color: "#D4AF37", // warna emas
        fontSize: "40px",
        filter: "drop-shadow(0 0 6px rgba(212, 175, 55, 0.3))",
      }}
    />
  ),
  className: "custom-gold-marker", // boleh kosong agar tidak ada default blue marker
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35],
});

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="pt-24 bg-[--bg-main] text-soft min-h-screen">
      {/* ================================ HERO ================================ */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/contact-bg.jpg')] bg-cover bg-center opacity-20"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto px-6 py-24 text-center"
        >
          <h1 className="text-5xl font-primary text-gold drop-shadow-lg">
            {t("contact.title")}
          </h1>
          <p className="max-w-2xl mx-auto mt-4 text-lg font-secondary text-soft/80">
            {t("contact.subtitle")}
          </p>

          {/* GOLD SEPARATOR */}
          <div className="mt-6 flex justify-center">
            <div className="w-24 h-[3px] bg-[--accent-gold] animate-pulse-soft rounded-full"></div>
          </div>
        </motion.div>
      </div>

      {/* ============================== CONTACT INFO =============================== */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-6xl mx-auto px-6 py-0 text-center"
        >
          <SectionTitle
            title={t("contact.info_title")}
            subtitle={t("contact.info_sub")}
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 mt-10">
          {/* PHONE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-8 bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-xl shadow-soft hover:shadow-gold glow-gold transition"
          >
            <FaPhone className="text-gold text-3xl mb-4" />
            <h3 className="text-xl font-primary text-gold">
              {t("contact.phone")}
            </h3>
            <p className="font-secondary text-soft/80">+62 812-3456-7890</p>
          </motion.div>

          {/* EMAIL */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-xl shadow-soft hover:shadow-gold glow-gold transition"
          >
            <FaEnvelope className="text-gold text-3xl mb-4" />
            <h3 className="text-xl font-primary text-gold">
              {t("contact.email")}
            </h3>
            <p className="font-secondary text-soft/80">support@luxcraft.id</p>
          </motion.div>

          {/* LOCATION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="p-8 bg-[--bg-secondary] border border-[--accent-gold-dark] rounded-xl shadow-soft hover:shadow-gold glow-gold transition"
          >
            <FaMapMarkerAlt className="text-gold text-3xl mb-4" />
            <h3 className="text-xl font-primary text-gold">
              {t("contact.location")}
            </h3>
            <p className="font-secondary text-soft/80">
              Jakarta Selatan, Indonesia
            </p>
          </motion.div>
        </div>
      </div>

      {/* ================================ FORM ================================ */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <SectionTitle
          title={t("contact.form_title")}
          subtitle={t("contact.form_sub")}
        />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-10"
        >
          <ContactForm />
        </motion.div>
      </div>

      {/* MAP SECTION */}
      <div className="bg-[--bg-secondary] py-20 border-t border-[--accent-gold-dark]">
        <div className="max-w-6xl mx-auto px-6">
          <SectionTitle
            title={t("contact.map_title")}
            subtitle={t("contact.map_sub")}
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden border border-[--accent-gold] shadow-gold relative z-10"
          >
            <MapContainer
              center={[-6.2, 106.816666]}
              zoom={7}
              scrollWheelZoom={false}
              style={{ height: "400px", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[-6.2, 106.816666]} icon={goldIcon}>
                <Popup>{t("contact.office_marker")}</Popup>
              </Marker>
            </MapContainer>
          </motion.div>
        </div>
      </div>

      {/* ================================ FAQ ================================ */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <SectionTitle title={t("contact.faq_title")} subtitle="" />

        <div className="mt-10 space-y-4">
          {["q1", "q2", "q3"].map((q, idx) => (
            <motion.details
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-[--bg-secondary] border border-[--accent-gold-dark]
                         p-5 rounded-xl shadow-soft hover:shadow-gold cursor-pointer"
            >
              <summary className="text-gold font-primary text-lg cursor-pointer">
                {t(`contact.faq.${q}.q`)}
              </summary>
              <p className="mt-2 text-soft/80 font-secondary">
                {t(`contact.faq.${q}.a`)}
              </p>
            </motion.details>
          ))}
        </div>
      </div>

      {/* ============================ SOCIAL MEDIA ============================== */}
      <div className="bg-[--bg-secondary] border-t border-[--accent-gold-dark] py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-xl font-primary text-gold mb-6">
            {t("contact.follow")}
          </h3>

          <div className="flex justify-center gap-8 text-3xl text-gold">
            <FaInstagram className="hover:scale-110 transition cursor-pointer" />
            <FaFacebook className="hover:scale-110 transition cursor-pointer" />
            <FaWhatsapp className="hover:scale-110 transition cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
