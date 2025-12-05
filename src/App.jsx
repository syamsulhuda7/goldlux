import { Routes, Route } from "react-router";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Partners from "./pages/Partners";
import WishlistPage from "./pages/Wishlist";
import ProductsPage from "./pages/Products";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route
          path="/compare"
          element={<ProductsPage /* could show compare state */ />}
        />
      </Routes>

      <Footer />
    </>
  );
}
