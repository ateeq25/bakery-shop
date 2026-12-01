import { categoryImages, productImages } from "./images";

const categoryList = [
  { id: "cakes", label: "Cakes", emoji: "🎂" },
  { id: "cupcakes", label: "Cupcakes", emoji: "🧁" },
  { id: "cookies", label: "Cookies", emoji: "🍪" },
  { id: "pastries", label: "Pastries", emoji: "🥐" },
  { id: "other", label: "Other bakes", emoji: "🍞" },
];

export const categories = categoryList.map((category) => ({
  ...category,
  image: categoryImages[category.id],
}));

// Option groups shared by several products are defined once and reused.
const cakeSize = {
  id: "size",
  label: "Size",
  choices: [
    { id: "6-inch", label: "6-inch (serves 8)", extra: 0 },
    { id: "8-inch", label: "8-inch (serves 14)", extra: 8000 },
    { id: "10-inch", label: "10-inch (serves 22)", extra: 18000 },
  ],
};

const cupcakeBox = {
  id: "box",
  label: "Box size",
  choices: [
    { id: "box-6", label: "Box of 6", extra: 0 },
    { id: "box-12", label: "Box of 12", extra: 6000 },
    { id: "box-24", label: "Box of 24", extra: 18000 },
  ],
};

const cookieBox = {
  id: "box",
  label: "Box size",
  choices: [
    { id: "box-6", label: "Box of 6", extra: 0 },
    { id: "box-12", label: "Box of 12", extra: 4000 },
  ],
};

const productList = [
  {
    id: "chocolate-fudge-cake",
    name: "Chocolate fudge cake",
    category: "cakes",
    price: 25000,
    emoji: "🎂",
    featured: true,
    description:
      "Three layers of moist chocolate sponge with rich fudge frosting.",
    options: [cakeSize],
  },
  {
    id: "red-velvet-cake",
    name: "Red velvet cake",
    category: "cakes",
    price: 28000,
    emoji: "🍰",
    featured: true,
    description: "Classic red velvet with silky cream cheese frosting.",
    options: [cakeSize],
  },
  {
    id: "vanilla-birthday-cake",
    name: "Vanilla birthday cake",
    category: "cakes",
    price: 22000,
    emoji: "🎂",
    featured: true,
    description: "A light vanilla sponge, decorated for your celebration.",
    options: [
      cakeSize,
      {
        id: "flavour",
        label: "Flavour",
        choices: [
          { id: "vanilla", label: "Vanilla", extra: 0 },
          { id: "strawberry", label: "Strawberry", extra: 1500 },
          { id: "lemon", label: "Lemon", extra: 1500 },
        ],
      },
    ],
  },
  {
    id: "vanilla-cupcakes",
    name: "Vanilla cupcakes",
    category: "cupcakes",
    price: 6000,
    emoji: "🧁",
    featured: true,
    description: "Fluffy vanilla cupcakes topped with buttercream swirls.",
    options: [cupcakeBox],
  },
  {
    id: "chocolate-cupcakes",
    name: "Chocolate cupcakes",
    category: "cupcakes",
    price: 6000,
    emoji: "🧁",
    featured: true,
    description: "Deep chocolate cupcakes with chocolate ganache.",
    options: [cupcakeBox],
  },
  {
    id: "chocolate-chip-cookies",
    name: "Chocolate chip cookies",
    category: "cookies",
    price: 4000,
    emoji: "🍪",
    featured: true,
    description: "Crisp edges, soft centres and plenty of chocolate chips.",
    options: [cookieBox],
  },
  {
    id: "oatmeal-raisin-cookies",
    name: "Oatmeal raisin cookies",
    category: "cookies",
    price: 4000,
    emoji: "🍪",
    featured: true,
    description: "Chewy oatmeal cookies with plump raisins and cinnamon.",
    options: [cookieBox],
  },
  {
    id: "meat-pie",
    name: "Meat pie",
    category: "pastries",
    price: 1500,
    emoji: "🥧",
    featured: true,
    description: "Flaky golden pastry filled with spiced minced beef.",
  },
  {
    id: "butter-croissant",
    name: "Butter croissant",
    category: "pastries",
    price: 1200,
    emoji: "🥐",
    featured: true,
    description: "Buttery, flaky layers, baked fresh every morning.",
  },
  {
    id: "banana-bread",
    name: "Banana bread",
    category: "other",
    price: 4500,
    emoji: "🍌",
    featured: true,
    description: "Moist banana loaf with a hint of nutmeg.",
  },
  {
    id: "agege-bread",
    name: "Agege bread",
    category: "other",
    price: 1800,
    emoji: "🍞",
    featured: false,
    description: "Soft, dense and slightly sweet, perfect with any meal.",
  },
  {
    id: "chin-chin",
    name: "Chin chin",
    category: "other",
    price: 3000,
    emoji: "🥨",
    featured: false,
    description: "Crunchy, lightly sweet bites in a resealable bag.",
  },
];

export const products = productList.map((product) => ({
  ...product,
  image: productImages[product.id],
}));