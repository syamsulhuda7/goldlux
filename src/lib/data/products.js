// src/lib/data/products.js
import img1 from "../../assets/images/1.webp";
import img2 from "../../assets/images/2.webp";
import img3 from "../../assets/images/3.webp";
import img4 from "../../assets/images/4.webp";
import img5 from "../../assets/images/5.webp";
import img6 from "../../assets/images/6.webp";
import img7 from "../../assets/images/7.webp";
import img8 from "../../assets/images/8.webp";
import img9 from "../../assets/images/9.webp";
import img10 from "../../assets/images/10.webp";
import img11 from "../../assets/images/11.webp";
import img12 from "../../assets/images/12.webp";
import img13 from "../../assets/images/13.webp";
import img14 from "../../assets/images/14.webp";
import img15 from "../../assets/images/15.webp";
import img16 from "../../assets/images/16.webp";
import img17 from "../../assets/images/17.webp";
import img18 from "../../assets/images/18.webp";
import img19 from "../../assets/images/19.webp";
import img20 from "../../assets/images/20.webp";
import img21 from "../../assets/images/21.webp";
import img22 from "../../assets/images/22.webp";
import img23 from "../../assets/images/23.webp";
import img24 from "../../assets/images/24.webp";
import img25 from "../../assets/images/25.webp";
import img26 from "../../assets/images/26.webp";
import img27 from "../../assets/images/27.webp";

const PRODUCTS = [
  {
    id: "aurora-ring",
    name: "Aurora Diamond Ring",
    price: "Rp 12.500.000",
    category: "Ring",
    images: [img1, img11, img21],
    short: "Cincin berlian elegan dengan potongan princess cut.",
    specs: {
      metal: "24K Gold",
      stone: "Diamond",
      weight: "5 gr",
      warranty: "Lifetime authenticity",
    },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "celestia-bracelet",
    name: "Celestia Gold Bracelet",
    price: "Rp 8.900.000",
    category: "Bracelet",
    images: [img2, img12],
    short: "Gelang emas premium 22K dengan desain timeless.",
    specs: {
      metal: "22K Gold",
      weight: "7 gr",
      clasp: "Secure lock",
      warranty: "1 year",
    },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "imperial-necklace",
    name: "Imperial Sapphire Necklace",
    price: "Rp 18.000.000",
    category: "Necklace",
    images: [img3, img13, img23],
    short: "Kalung sapphire biru dengan sentuhan klasik.",
    specs: {
      metal: "18K Gold",
      stone: "Sapphire",
      length: "45 cm",
      warranty: "2 years",
    },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  // tambahan 17 item contoh (singkat)
  {
    id: "luna-earrings",
    name: "Luna Pearl Earrings",
    price: "Rp 4.200.000",
    category: "Earrings",
    images: [img4, img14],
    short: "Anting mutiara elegan untuk koleksi harian.",
    specs: { metal: "18K Gold", stone: "Pearl", weight: "3 gr" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Classic",
    price: "Rp 7.500.000",
    category: "Ring",
    images: [img5, img15],
    short: "Cincin solitaire yang klasik dan mewah.",
    specs: { metal: "24K Gold", stone: "Diamond", weight: "4 gr" },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "regal-bangle",
    name: "Regal Gold Bangle",
    price: "Rp 6.300.000",
    category: "Bracelet",
    images: [img6, img16, img26],
    short: "Bangle solid dengan finishing mirror polish.",
    specs: { metal: "22K Gold", weight: "10 gr" },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "opal-pendant",
    name: "Opal Radiance Pendant",
    price: "Rp 9.100.000",
    category: "Necklace",
    images: [img7, img17],
    short: "Liontin opal warna-warni, desain modern.",
    specs: { metal: "18K Gold", stone: "Opal", length: "50 cm" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  {
    id: "heritage-set",
    name: "Heritage Wedding Set",
    price: "Rp 42.000.000",
    category: "Wedding",
    images: [img8, img18],
    short: "Set pernikahan lengkap dengan ukiran tradisional.",
    specs: {
      metal: "24K Gold",
      pieces: "2",
      warranty: "Lifetime authenticity",
    },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "nova-ring",
    name: "Nova Cocktail Ring",
    price: "Rp 5.600.000",
    category: "Ring",
    images: [img9, img19],
    short: "Ring statement untuk acara spesial.",
    specs: { metal: "18K Gold", stone: "Cubic zirconia", weight: "6 gr" },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "celine-ear",
    name: "Celine Hoop Earrings",
    price: "Rp 3.200.000",
    category: "Earrings",
    images: [img10, img20],
    short: "Hoop kecil dengan sentuhan tekstur modern.",
    specs: { metal: "22K Gold", weight: "2.5 gr" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  {
    id: "royal-cuff",
    name: "Royal Cuff",
    price: "Rp 15.000.000",
    category: "Bracelet",
    images: [img11, img22],
    short: "Cuff mewah dengan ukiran halus.",
    specs: { metal: "24K Gold", weight: "18 gr" },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "estelle-neck",
    name: "Estelle Chain Necklace",
    price: "Rp 2.800.000",
    category: "Necklace",
    images: [img12, img24, img7],
    short: "Rantai sederhana untuk pemakaian sehari-hari.",
    specs: { metal: "18K Gold", length: "45 cm" },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "luxe-brooch",
    name: "Luxe Brooch",
    price: "Rp 7.200.000",
    category: "Accessory",
    images: [img13, img25],
    short: "Bros vintage yang elegan untuk blazer formal.",
    specs: { metal: "18K Gold", stone: "Pearl" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  {
    id: "opal-set",
    name: "Opal Classic Set",
    price: "Rp 26.000.000",
    category: "Set",
    images: [img14, img27, img10],
    short: "Set komplet kalung & anting opal.",
    specs: { metal: "18K Gold", pieces: "2" },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "eclipse-ring",
    name: "Eclipse Statement Ring",
    price: "Rp 9.900.000",
    category: "Ring",
    images: [img15, img20],
    short: "Ring berukuran besar dengan desain kontemporer.",
    specs: { metal: "24K Gold", stone: "Onyx" },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "aurora-set",
    name: "Aurora Bridal Set",
    price: "Rp 52.000.000",
    category: "Wedding",
    images: [img16, img8],
    short: "Set bridal eksklusif dengan berlian pilihan.",
    specs: { metal: "24K Gold", pieces: "3", warranty: "Lifetime" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
  {
    id: "venetian-brace",
    name: "Venetian Chain Bracelet",
    price: "Rp 4.500.000",
    category: "Bracelet",
    images: [img17, img1, img5],
    short: "Gelang chain klasik dengan craftsmanship tinggi.",
    specs: { metal: "22K Gold", weight: "5 gr" },
    ar: "/models/botolbedak.glb",
  },
  {
    id: "serene-ear",
    name: "Serene Drop Earrings",
    price: "Rp 6.700.000",
    category: "Earrings",
    images: [img18, img9],
    short: "Anting menggantung elegan dengan nuansa modern.",
    specs: { metal: "18K Gold", length: "6 cm" },
    ar: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
  },
  {
    id: "celestial-pendant",
    name: "Celestial Pendant",
    price: "Rp 3.900.000",
    category: "Necklace",
    images: [img26, img27],
    short: "Liontin sederhana dengan aksen emas halus.",
    specs: { metal: "18K Gold", stone: "None" },
    ar: "https://modelviewer.dev/shared-assets/models/Lantern.glb",
  },
];

export default PRODUCTS;
