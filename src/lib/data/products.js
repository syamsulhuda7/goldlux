// src/lib/data/products.js
const PRODUCTS = [
  {
    id: "aurora-ring",
    name: "Aurora Diamond Ring",
    price: "Rp 12.500.000",
    category: "Ring",
    images: [
      "https://images.unsplash.com/photo-1549492423-3d6ccf9f4f7b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600&auto=format&fit=crop",
    ],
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
    images: [
      "https://images.unsplash.com/photo-1526378722987-8d1c5b52d1c3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Gelang emas premium 22K dengan desain timeless.",
    specs: {
      metal: "22K Gold",
      weight: "7 gr",
      clasp: "Secure lock",
      warranty: "1 year",
    },
  },
  {
    id: "imperial-necklace",
    name: "Imperial Sapphire Necklace",
    price: "Rp 18.000.000",
    category: "Necklace",
    images: [
      "https://images.unsplash.com/photo-1506619216599-9d16a2a5b2f8?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Kalung sapphire biru dengan sentuhan klasik.",
    specs: {
      metal: "18K Gold",
      stone: "Sapphire",
      length: "45 cm",
      warranty: "2 years",
    },
  },
  // tambahan 17 item contoh (singkat)
  {
    id: "luna-earrings",
    name: "Luna Pearl Earrings",
    price: "Rp 4.200.000",
    category: "Earrings",
    images: [
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Anting mutiara elegan untuk koleksi harian.",
    specs: { metal: "18K Gold", stone: "Pearl", weight: "3 gr" },
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Classic",
    price: "Rp 7.500.000",
    category: "Ring",
    images: [
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Cincin solitaire yang klasik dan mewah.",
    specs: { metal: "24K Gold", stone: "Diamond", weight: "4 gr" },
  },
  {
    id: "regal-bangle",
    name: "Regal Gold Bangle",
    price: "Rp 6.300.000",
    category: "Bracelet",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Bangle solid dengan finishing mirror polish.",
    specs: { metal: "22K Gold", weight: "10 gr" },
  },
  {
    id: "opal-pendant",
    name: "Opal Radiance Pendant",
    price: "Rp 9.100.000",
    category: "Necklace",
    images: [
      "https://images.unsplash.com/photo-1520975911880-5ab0b7a9e3d7?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Liontin opal warna-warni, desain modern.",
    specs: { metal: "18K Gold", stone: "Opal", length: "50 cm" },
  },
  {
    id: "heritage-set",
    name: "Heritage Wedding Set",
    price: "Rp 42.000.000",
    category: "Wedding",
    images: [
      "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Set pernikahan lengkap dengan ukiran tradisional.",
    specs: {
      metal: "24K Gold",
      pieces: "2",
      warranty: "Lifetime authenticity",
    },
  },
  {
    id: "nova-ring",
    name: "Nova Cocktail Ring",
    price: "Rp 5.600.000",
    category: "Ring",
    images: [
      "https://images.unsplash.com/photo-1556228720-9d0b9e9e9d3d?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Ring statement untuk acara spesial.",
    specs: { metal: "18K Gold", stone: "Cubic zirconia", weight: "6 gr" },
  },
  {
    id: "celine-ear",
    name: "Celine Hoop Earrings",
    price: "Rp 3.200.000",
    category: "Earrings",
    images: [
      "https://images.unsplash.com/photo-1540991564-ec6f9f7cf6d4?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Hoop kecil dengan sentuhan tekstur modern.",
    specs: { metal: "22K Gold", weight: "2.5 gr" },
  },
  {
    id: "royal-cuff",
    name: "Royal Cuff",
    price: "Rp 15.000.000",
    category: "Bracelet",
    images: [
      "https://images.unsplash.com/photo-1533158641895-373d9f6d0a6b?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Cuff mewah dengan ukiran halus.",
    specs: { metal: "24K Gold", weight: "18 gr" },
  },
  {
    id: "estelle-neck",
    name: "Estelle Chain Necklace",
    price: "Rp 2.800.000",
    category: "Necklace",
    images: [
      "https://images.unsplash.com/photo-1585386959984-a4155229f5b0?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Rantai sederhana untuk pemakaian sehari-hari.",
    specs: { metal: "18K Gold", length: "45 cm" },
  },
  {
    id: "luxe-brooch",
    name: "Luxe Brooch",
    price: "Rp 7.200.000",
    category: "Accessory",
    images: [
      "https://images.unsplash.com/photo-1598032895397-e8d45a3d1dd5?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Bros vintage yang elegan untuk blazer formal.",
    specs: { metal: "18K Gold", stone: "Pearl" },
  },
  {
    id: "opal-set",
    name: "Opal Classic Set",
    price: "Rp 26.000.000",
    category: "Set",
    images: [
      "https://images.unsplash.com/photo-1533113272474-5f0a3b4a9b5e?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Set komplet kalung & anting opal.",
    specs: { metal: "18K Gold", pieces: "2" },
  },
  {
    id: "eclipse-ring",
    name: "Eclipse Statement Ring",
    price: "Rp 9.900.000",
    category: "Ring",
    images: [
      "https://images.unsplash.com/photo-1543932159-af3d1a8aa7d4?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Ring berukuran besar dengan desain kontemporer.",
    specs: { metal: "24K Gold", stone: "Onyx" },
  },
  {
    id: "aurora-set",
    name: "Aurora Bridal Set",
    price: "Rp 52.000.000",
    category: "Wedding",
    images: [
      "https://images.unsplash.com/photo-1549996811-04d2d4f8b7f9?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Set bridal eksklusif dengan berlian pilihan.",
    specs: { metal: "24K Gold", pieces: "3", warranty: "Lifetime" },
  },
  {
    id: "venetian-brace",
    name: "Venetian Chain Bracelet",
    price: "Rp 4.500.000",
    category: "Bracelet",
    images: [
      "https://images.unsplash.com/photo-1541542684-8d2d4e0f9b5a?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Gelang chain klasik dengan craftsmanship tinggi.",
    specs: { metal: "22K Gold", weight: "5 gr" },
  },
  {
    id: "serene-ear",
    name: "Serene Drop Earrings",
    price: "Rp 6.700.000",
    category: "Earrings",
    images: [
      "https://images.unsplash.com/photo-1520975911880-5ab0b7a9e3d7?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Anting menggantung elegan dengan nuansa modern.",
    specs: { metal: "18K Gold", length: "6 cm" },
  },
  {
    id: "celestial-pendant",
    name: "Celestial Pendant",
    price: "Rp 3.900.000",
    category: "Necklace",
    images: [
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1600&auto=format&fit=crop",
    ],
    short: "Liontin sederhana dengan aksen emas halus.",
    specs: { metal: "18K Gold", stone: "None" },
  },
];

export default PRODUCTS;
