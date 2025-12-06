import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  const toggleTheme = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      html.classList.contains("dark") ? "dark" : "light"
    );
  };

  return (
    <header className="fixed top-0 left-0 w-full nav-glass shadow z-50">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="text-2xl font-primary font-bold text-gold tracking-wide"
        >
          GoldLux
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium">
          <NavItem to="/" label={t("nav.home")} />
          <NavItem to="/products" label={t("nav.products")} />
          <NavItem to="/wishlist" label={t("nav.wishlists")} />
          {/* <NavItem to="/gallery" label={t("nav.gallery")} /> */}
          <NavItem to="/partners" label={t("nav.partners")} />
          <NavItem to="/about" label={t("nav.about")} />
          <NavItem to="/careers" label={t("nav.careers")} />
          <NavItem to="/contact" label={t("nav.contact")} />

          {/* Language Switch */}
          <select
            className="lang-select text-sm"
            onChange={(e) => i18n.changeLanguage(e.target.value)}
          >
            <option value="id">ID</option>
            <option value="en">EN</option>
          </select>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded hover:bg-black/10 dark:hover:bg-white/10 transition"
          >
            <Sun className="w-5 h-5 dark:hidden text-gold" />
            <Moon className="w-5 h-5 hidden dark:block text-gold" />
          </button>
        </ul>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden text-gold text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="md:hidden bg-[var(--bg-secondary)] border-b border-gold-light px-6 py-4 space-y-4 shadow-lg"
        >
          <MobileItem to="/" label={t("nav.home")} />
          <MobileItem to="/products" label={t("nav.products")} />
          <MobileItem to="/wishlist" label={t("nav.wishlists")} />
          {/* <MobileItem to="/gallery" label={t("nav.gallery")} /> */}
          <MobileItem to="/partners" label={t("nav.partners")} />
          <MobileItem to="/about" label={t("nav.about")} />
          <MobileItem to="/careers" label={t("nav.careers")} />
          <MobileItem to="/contact" label={t("nav.contact")} />

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-4 pt-4"
          >
            <select
              className="lang-select text-sm"
              onChange={(e) => i18n.changeLanguage(e.target.value)}
            >
              <option value="id">ID</option>
              <option value="en">EN</option>
            </select>

            <button
              onClick={(e) => {
                toggleTheme();
                e.stopPropagation();
              }}
              className="p-2 rounded hover:bg-black/10 dark:hover:bg-white/10 transition"
            >
              <Sun className="w-5 h-5 dark:hidden text-gold" />
              <Moon className="w-5 h-5 hidden dark:block text-gold" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* NAV ITEM ----------------------------------------- */
function NavItem({ to, label }) {
  return (
    <li>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `transition px-1 pb-1 border-b-2 ${
            isActive
              ? "border-gold text-gold"
              : "border-transparent hover:border-gold hover:text-gold text-[var(--text-main)]"
          }`
        }
      >
        {label}
      </NavLink>
    </li>
  );
}

/* MOBILE ITEM --------------------------------------- */
function MobileItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block py-1 ${
          isActive
            ? "text-gold font-semibold"
            : "text-[var(--text-main)] hover:text-gold"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
