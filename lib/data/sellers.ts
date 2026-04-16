export interface Seller {
  id: string;
  name: string;
  stanNumber: string;
  description: string;
  owner: string;
  phone: string;
  image: string;
}

export const sellers: Seller[] = [
  {
    id: "seller-1",
    name: "Stan A - Nasi Goreng Pak Budi",
    stanNumber: "A",
    description:
      "Spesialis nasi goreng dan mie goreng dengan berbagai varian rasa",
    owner: "Pak Budi",
    phone: "081234567890",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
  },
  {
    id: "seller-2",
    name: "Stan B - Warung Makan Ibu Siti",
    stanNumber: "B",
    description:
      "Menu masakan rumahan lengkap dengan lauk pauk tradisional",
    owner: "Ibu Siti",
    phone: "081234567891",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
  },
  {
    id: "seller-3",
    name: "Stan C - Minuman Segar",
    stanNumber: "C",
    description: "Aneka minuman segar, jus buah, dan es campur",
    owner: "Pak Ahmad",
    phone: "081234567892",
    image:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?w=800&q=80",
  },
  {
    id: "seller-4",
    name: "Stan D - Snack & Cemilan",
    stanNumber: "D",
    description:
      "Berbagai macam snack, gorengan, dan cemilan untuk teman belajar",
    owner: "Ibu Ani",
    phone: "081234567893",
    image:
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80",
  },
  {
    id: "seller-5",
    name: "Stan E - Bakso & Mie Ayam",
    stanNumber: "E",
    description: "Bakso kuah, bakso goreng, dan mie ayam spesial",
    owner: "Pak Joko",
    phone: "081234567894",
    image:
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80",
  },
  {
    id: "seller-6",
    name: "Stan F - Soto & Gule",
    stanNumber: "F",
    description: "Soto ayam, soto daging, dan gulai kambing khas Padang",
    owner: "Ibu Dewi",
    phone: "081234567895",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
  },
  {
    id: "seller-7",
    name: "Stan G - Dessert & Kue",
    stanNumber: "G",
    description: "Berbagai kue basah, kue kering, dan dessert manis",
    owner: "Ibu Linda",
    phone: "081234567896",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
  },
];
