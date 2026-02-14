export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Vet Anti-Biotic Plus",
    description: "Broad spectrum antibiotic for cattle and poultry. Effective against respiratory and digestive infections.",
    price: 2500,
    category: "Antibiotics",
    image: "/n1.jpeg",
    stock: 50
  },
  {
    id: 2,
    name: "Calcium Boost Pro",
    description: "High potency calcium supplement for milk fever prevention in dairy animals.",
    price: 1800,
    category: "Supplements",
    image: "/n2.jpeg",
    stock: 35
  },
  {
    id: 3,
    name: "Dewormer Ultra",
    description: "Advanced deworming formula for all livestock. Safe and highly effective.",
    price: 1200,
    category: "Dewormers",
    image: "/n3.jpeg",
    stock: 80
  },
  {
    id: 4,
    name: "Vitamin B-Complex",
    description: "Essential B-vitamins for improved metabolism and growth in animals.",
    price: 950,
    category: "Vitamins",
    image: "/n4.jpeg",
    stock: 60
  },
  {
    id: 5,
    name: "Poultry Multi-Vite",
    description: "Complete vitamin and mineral supplement for poultry birds.",
    price: 1500,
    category: "Poultry",
    image: "/n5.jpeg",
    stock: 45
  },
  {
    id: 6,
    name: "Liver Tonic Max",
    description: "Liver support formula for improved digestion and toxin removal.",
    price: 1100,
    category: "Tonics",
    image: "/n1.jpeg",
    stock: 55
  },
  {
    id: 7,
    name: "Cattle Immune Boost",
    description: "Immune system enhancer for cattle. Protects against common diseases.",
    price: 2200,
    category: "Immunity",
    image: "/n2.jpeg",
    stock: 30
  },
  {
    id: 8,
    name: "Wound Healing Spray",
    description: "Fast-acting antiseptic spray for wounds and injuries in animals.",
    price: 850,
    category: "First Aid",
    image: "/n3.jpeg",
    stock: 70
  },
  {
    id: 9,
    name: "Mineral Block Premium",
    description: "Nutrient-rich mineral block for livestock health and productivity.",
    price: 600,
    category: "Minerals",
    image: "/n4.jpeg",
    stock: 100
  },
  {
    id: 10,
    name: "Mastitis Care Kit",
    description: "Complete treatment kit for mastitis in dairy cattle.",
    price: 3500,
    category: "Treatments",
    image: "/n5.jpeg",
    stock: 25
  },
  {
    id: 11,
    name: "Poultry Vaccine Pack",
    description: "Essential vaccines for disease prevention in poultry farms.",
    price: 4500,
    category: "Vaccines",
    image: "/n1.jpeg",
    stock: 20
  },
  {
    id: 12,
    name: "Digestive Aid Plus",
    description: "Probiotic formula for healthy digestion in all animals.",
    price: 1350,
    category: "Digestive",
    image: "/n2.jpeg",
    stock: 40
  }
];

export const categories = [
  "All",
  "Antibiotics",
  "Supplements", 
  "Dewormers",
  "Vitamins",
  "Poultry",
  "Tonics",
  "Immunity",
  "First Aid",
  "Minerals",
  "Treatments",
  "Vaccines",
  "Digestive"
];

export const shopInfo = {
  name: "Hafiz Sajid Veterinary Medicines",
  owner: "Hafiz Syed Sajid Hussain",
  phone: "0308 4591993",
  email: "sajidsyedhafizsajidsyed@gmail.com",
  address: "Village Adlana, Tehsil Bhawana, District Chiniot, Punjab, Pakistan",
  description: "Your trusted partner in animal healthcare. Quality veterinary medicines and supplements for all livestock.",
  hours: {
    weekdays: "8:00 AM - 9:00 PM",
    sunday: "9:00 AM - 6:00 PM"
  }
};