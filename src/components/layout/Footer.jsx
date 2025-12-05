import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer mt-20 py-12 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* COMPANY */}
        <div>
          <h3 className="font-primary text-xl mb-3 text-gold">GoldLux</h3>
          <p className="text-soft">
            {t("footer.desc") ||
              "Elegance crafted through generations. Premium gold & jewelry collections."}
          </p>
        </div>

        {/* NAVIGATION */}
        <div>
          <h4 className="text-gold mb-3 font-semibold">
            {t("footer.navigation")}
          </h4>
          <ul className="space-y-2">
            <FooterLink to="/" label={t("nav.home")} />
            <FooterLink to="/products" label={t("nav.products")} />
            <FooterLink to="/gallery" label={t("nav.gallery")} />
            <FooterLink to="/partners" label={t("nav.partners")} />
          </ul>
        </div>

        {/* COMPANY INFO */}
        <div>
          <h4 className="text-gold mb-3 font-semibold">
            {t("footer.company")}
          </h4>
          <ul className="space-y-2">
            <FooterLink to="/about" label={t("nav.about")} />
            <FooterLink to="/careers" label={t("nav.careers")} />
            <FooterLink to="/contact" label={t("nav.contact")} />
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-gold mb-3 font-semibold">
            {t("footer.contact")}
          </h4>
          <p className="text-soft">{t("footer.phone")}: 0812-3456-7890</p>
          <p className="text-soft">Email: support@goldlux.com</p>
        </div>
      </div>

      <div className="text-center mt-10 text-soft text-xs">
        © {new Date().getFullYear()} GoldLux. All rights reserved.
      </div>
    </footer>
  );
}

function FooterLink({ to, label }) {
  return (
    <li>
      <Link className="hover:text-gold transition" to={to}>
        {label}
      </Link>
    </li>
  );
}
