export const companyInfo = {
  name: "Aurora Gold & Jewelry",
  tagline: "Elegance Crafted in Every Detail",
  description: `
    Aurora Gold & Jewelry adalah perusahaan perhiasan premium yang berfokus pada
    desain elegan, material berkualitas tinggi, dan craftsmanship yang tanpa kompromi.
    Sejak 1992, kami telah melayani ribuan pelanggan dengan koleksi emas,
    berlian, dan batu permata yang dibuat oleh pengrajin profesional.
  `,
  established: 1992,
  mission: `
    Memberikan kemewahan yang dapat dinikmati setiap orang melalui desain elegan,
    harga transparan, dan layanan yang berkelas internasional.
  `,
  vision: `
    Menjadi brand perhiasan paling terpercaya dan inovatif di Asia Tenggara.
  `,
  values: [
    "Craftsmanship Excellence",
    "Premium Materials",
    "Transparent Pricing",
    "Lifetime Support",
    "Customer-Centric Experience",
  ],
};

export const products = [
  {
    id: 1,
    name: "Aurora Diamond Ring",
    price: "Rp 12.500.000",
    category: "Ring",
    image: "/images/ring1.jpg",
    description:
      "Cincin berlian elegan dengan potongan princess cut yang memancarkan keanggunan.",
  },
  {
    id: 2,
    name: "Celestia Gold Bracelet",
    price: "Rp 8.900.000",
    category: "Bracelet",
    image: "/images/bracelet1.jpg",
    description:
      "Gelang emas premium 22K dengan desain timeless, cocok untuk daily luxury.",
  },
  {
    id: 3,
    name: "Imperial Sapphire Necklace",
    price: "Rp 18.000.000",
    category: "Necklace",
    image: "/images/necklace1.jpg",
    description:
      "Kalung sapphire biru dengan sentuhan desain klasik dan material emas 18K.",
  },
  // Tambahkan sampai 20 item…
];

export const testimonials = [
  {
    name: "Maya Santoso",
    message:
      "Pelayanan sangat ramah dan profesional. Cincinnya benar-benar indah dan berkelas!",
    location: "Surabaya",
    rating: 5,
    image: "/images/testi1.jpg",
  },
  {
    name: "Rian Putra",
    message:
      "Harga transparan dan kualitas emasnya mantap. Recommended untuk hadiah!",
    location: "Jakarta",
    rating: 5,
    image: "/images/testi2.jpg",
  },
  // sampai 8 item...
];

export const team = [
  {
    name: "Jonathan Prasetyo",
    role: "Master Craftsman",
    image: "/images/team1.jpg",
    description:
      "Memiliki pengalaman lebih dari 20 tahun dalam pembuatan perhiasan premium.",
  },
  {
    name: "Sarah Amelia",
    role: "Lead Designer",
    image: "/images/team2.jpg",
    description: "Spesialis desain modern minimalis dengan sentuhan luxury.",
  },
];

export const partners = [
  {
    id: 1,
    name: "Aurora Jewelry Bali",
    lat: -8.409518,
    lng: 115.188919,
    address: "Jl. Sunset Road No. 88, Bali",
  },
  {
    id: 2,
    name: "Aurora Jewelry Jakarta",
    lat: -6.208763,
    lng: 106.845599,
    address: "Jl. Sudirman No. 11, Jakarta",
  },
];

export const gallery = [
  { id: 1, image: "/images/gallery1.jpg", title: "Wedding Collection" },
  { id: 2, image: "/images/gallery2.jpg", title: "Diamond Collection" },
  // ...
];
