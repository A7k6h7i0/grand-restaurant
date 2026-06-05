import { images } from "./images";

export const siteConfig = {
  name: "Grand Restaurant",
  phone: "1.800.456.6743",
  phoneDisplay: "+65.4566743",
  address: "732/21 Second Street, Manchester",
  addressLine2: "King Street, Kingston United Kingdom",
  email: "hello@grandrestaurant.com",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Menus", href: "/menus" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Find Us", href: "/find-us" },
];

export const nutritionInfo = {
  calories: 480,
  totalFat: "20g",
  cholesterol: "60mg",
  sodium: "220 mg",
  totalCarbohydrates: "71g",
  protein: "5g",
};

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  ingredients: string;
  image: string;
  badge?: "New" | "Recommended" | "Healthy";
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters",
    items: [
      {
        id: "fried-potatoes",
        name: "Fried Potatoes With Garlic",
        price: 12.0,
        ingredients: "Potatoes / Olive Oil / Garlic",
        image: images.menuItems.friedPotatoes,
      },
      {
        id: "tuna-roast",
        name: "Tuna Roast Source",
        price: 24.5,
        ingredients: "Tuna / Potatoes / Rice",
        image: images.menuItems.tunaRoast,
      },
      {
        id: "roast-pork",
        name: "Roast Pork (4 Sticks)",
        price: 15.5,
        ingredients: "Pork / Veggies / Shoyu",
        image: images.menuItems.roastPork,
      },
      {
        id: "fried-chicken",
        name: "Salted Fried Chicken",
        price: 20.0,
        ingredients: "Chicken / Olive Oil / Salt",
        image: images.menuItems.friedChicken,
      },
      {
        id: "crab-curry",
        name: "Crab With Curry Sources",
        price: 24.5,
        ingredients: "Crab / Potatoes / Rice",
        image: images.menuItems.crabCurry,
      },
    ],
  },
  {
    id: "seafood",
    title: "Sea Food",
    items: [
      {
        id: "fried-potatoes-sea",
        name: "Fried Potatoes With Garlic",
        price: 12.0,
        ingredients: "Potatoes / Olive Oil / Garlic",
        image: images.menuItems.friedPotatoes,
      },
      {
        id: "tuna-roast-sea",
        name: "Tuna Roast Source",
        price: 24.5,
        ingredients: "Tuna / Potatoes / Rice",
        image: images.menuItems.tunaRoast,
      },
    ],
  },
  {
    id: "main-course",
    title: "Main Course",
    items: [
      {
        id: "meatloaf",
        name: "Meatloaf with Black Pepper-Honey BBQ",
        price: 19.9,
        ingredients: "Pepper / Chicken / Honey",
        image: images.menuItems.meatloaf,
      },
      {
        id: "prawn-sausage",
        name: "Prawn Sausage Cassoulet",
        price: 30.5,
        ingredients: "Prawn / Sausage / Totatos",
        image: images.menuItems.prawnSausage,
      },
      {
        id: "mushroom-bucatini",
        name: "Wild Mushroom Bucatini with Kale",
        price: 14.5,
        ingredients: "Mushroom / Veggie / White Sources",
        image: images.menuItems.mushroomBucatini,
        badge: "Healthy",
      },
      {
        id: "red-potatoes",
        name: "Roasted Red Potatoes with Rosemary",
        price: 15.5,
        ingredients: "Potatoes / Rosemary / Butter",
        image: images.menuItems.redPotatoes,
        badge: "Healthy",
      },
      {
        id: "green-beans",
        name: "Lemon and Garlic Green Beans",
        price: 14.5,
        ingredients: "Lemon / Garlic / Beans",
        image: images.menuItems.greenBeans,
        badge: "Healthy",
      },
      {
        id: "bacon-shrimp",
        name: "Bacon-Wrapped Shrimp with Garlic",
        price: 19.9,
        ingredients: "Bacon / Shrimp / Garlic",
        image: images.menuItems.baconShrimp,
      },
      {
        id: "lamb-skewers",
        name: "Lamb-Beef Kofka Skewers with Tzatziki",
        price: 24.5,
        ingredients: "Lamb / Wine / Butter",
        image: images.menuItems.lambSkewers,
      },
    ],
  },
];

export const blogPosts = [
  {
    id: "black-spaghetti",
    title: "Black Spaghetti with Rock Shrimp",
    excerpt:
      "Lorem ipsum dosectetur adipisicing elit, sed doLorem ipsum dolor sit amet, consectetur Nulla fringilla purus at leo dignissim congue Mauris elementum...",
    day: "20",
    month: "Apr",
    image: images.blog[0],
    slug: "black-spaghetti-with-rock-shrimp",
  },
  {
    id: "cooking-food",
    title: "Cooking Food With Love",
    excerpt:
      "Lorem ipsum dosectetur adipisicing elit, sed doLorem ipsum dolor sit amet, consectetur Nulla fringilla purus at leo dignissim congue Mauris elementum...",
    day: "18",
    month: "Apr",
    image: images.blog[1],
    slug: "cooking-food-with-love",
  },
  {
    id: "modern-fusion",
    title: "Modern Fusion Cuisine",
    excerpt:
      "Lorem ipsum dosectetur adipisicing elit, sed doLorem ipsum dolor sit amet, consectetur Nulla fringilla purus at leo dignissim congue Mauris elementum...",
    day: "17",
    month: "Apr",
    image: images.blog[2],
    slug: "modern-fusion-cuisine",
  },
  {
    id: "dining-experience",
    title: "Amazing Dining Experience Begins",
    excerpt:
      "Lorem ipsum dosectetur adipisicing elit, sed doLorem ipsum dolor sit amet, consectetur Nulla fringilla purus at leo dignissim congue Mauris elementum...",
    day: "16",
    month: "Apr",
    image: images.blog[3],
    slug: "amazing-dining-experience-begins",
  },
];

export const demoSites = [
  { name: "Bistro Restaurant", tag: "New" },
  { name: "Cocktail & Bar", tag: "New" },
  { name: "Sushi Restaurant", tag: "New" },
  { name: "Asian Restaurant", tag: "New" },
  { name: "Steakhouse", tag: "New" },
  { name: "Elegant Restaurant", tag: "New" },
  { name: "Fusion Restaurant" },
  { name: "Clean Food" },
  { name: "Pizza Restaurant" },
  { name: "Asian Fusion" },
  { name: "Fast Food & Burger" },
  { name: "Traditional Restaurant" },
  { name: "Main Demo" },
  { name: "Luxury Restaurant" },
  { name: "Chinese Restaurant" },
  { name: "Italian Restaurant" },
  { name: "Healthy Food" },
  { name: "Left Menu Layout" },
  { name: "Cafe & Bakery" },
];

export const openingHours = [
  {
    title: "Lunch Time",
    days: "Monday to Sunday",
    time: "10.30am - 3:00pm",
  },
  {
    title: "Dinner Time",
    days: "Monday to Sunday",
    time: "5.30pm - 11:00pm",
  },
];
