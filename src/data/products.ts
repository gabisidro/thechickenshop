import type { Product, Shop } from "@/types"; // Our own shapes, so every dish gets checked

export const shops: Shop[] = ["Andok's", "Jollibee", "Mang Inasal", "Chooks-to-Go", "Max's", "Bonchon"]; // The filter buttons

// Sample menu and prices for a school project
export const products: Product[] = [ // Miss or misspell a field and you get a red underline
  {
    id: "andoks-whole", name: "Whole Litson Manok", shop: "Andok's", style: "Roasted", // Who and what
    price: 330, stock: 8, image: "/images/roast.svg", // Numbers and picture
    description: "A whole chicken roasted slowly over charcoal, smoky outside and juicy inside.", // Copy for the detail page
    details: { Serves: "4 people", "Comes with": "Liver sauce" }, // Small table on the detail page
  },
  {
    id: "andoks-fried", name: "Crispy Fried Chicken, 2 pc", shop: "Andok's", style: "Fried",
    price: 165, stock: 14, image: "/images/fried.svg",
    description: "Two crunchy pieces with a light, peppery crust.",
    details: { Serves: "1 person", "Comes with": "Rice and gravy" },
  },
  {
    id: "jollibee-1pc", name: "Fried Chicken with Rice", shop: "Jollibee", style: "Fried",
    price: 99, stock: 25, image: "/images/meal.svg",
    description: "One crispy piece with warm rice. The classic after-school meal.",
    details: { Serves: "1 person", "Comes with": "Rice and gravy" },
  },
  {
    id: "jollibee-bucket", name: "Fried Chicken Bucket, 6 pc", shop: "Jollibee", style: "Fried",
    price: 499, stock: 3, image: "/images/bucket.svg",
    description: "Six pieces for sharing. Good for birthdays and movie nights.",
    details: { Serves: "3 to 4 people", "Comes with": "Gravy" },
  },
  {
    id: "inasal-paa", name: "Chicken Inasal, Leg", shop: "Mang Inasal", style: "Grilled",
    price: 159, stock: 18, image: "/images/inasal.svg",
    description: "Leg quarter in calamansi and lemongrass, grilled on a stick.",
    details: { Serves: "1 person", "Comes with": "Rice and chicken oil" },
  },
  {
    id: "inasal-pecho", name: "Chicken Inasal, Breast", shop: "Mang Inasal", style: "Grilled",
    price: 175, stock: 2, image: "/images/inasal.svg",
    description: "A big breast cut with the same smoky, tangy marinade.",
    details: { Serves: "1 person", "Comes with": "Rice and chicken oil" },
  },
  {
    id: "chooks-whole", name: "Sweet Roasted Chicken", shop: "Chooks-to-Go", style: "Roasted",
    price: 320, stock: 6, image: "/images/roast.svg",
    description: "Whole roasted chicken with a sweet glaze. No sauce needed.",
    details: { Serves: "4 people", "Comes with": "Nothing extra" },
  },
  {
    id: "chooks-pepper", name: "Pepper Roasted Chicken", shop: "Chooks-to-Go", style: "Roasted",
    price: 325, stock: 5, image: "/images/pepper.svg",
    description: "The same roast with a black pepper kick.",
    details: { Serves: "4 people", "Comes with": "Nothing extra" },
  },
  {
    id: "maxs-whole", name: "Whole Fried Chicken", shop: "Max's", style: "Fried",
    price: 649, stock: 4, image: "/images/whole.svg",
    description: "A whole chicken fried without batter until the skin turns golden.",
    details: { Serves: "4 people", "Comes with": "Sweet potato fries" },
  },
  {
    id: "maxs-half", name: "Half Fried Chicken", shop: "Max's", style: "Fried",
    price: 399, stock: 7, image: "/images/fried.svg",
    description: "Half a chicken, same crispy skin, just enough for two.",
    details: { Serves: "2 people", "Comes with": "Rice" },
  },
  {
    id: "bonchon-soy", name: "Soy Garlic Wings, 6 pc", shop: "Bonchon", style: "Wings",
    price: 285, stock: 10, image: "/images/wings.svg",
    description: "Double-fried wings brushed with soy garlic sauce.",
    details: { Serves: "1 to 2 people", "Spice level": "Mild" },
  },
  {
    id: "bonchon-spicy", name: "Spicy Wings, 6 pc", shop: "Bonchon", style: "Wings",
    price: 285, stock: 1, image: "/images/spicy.svg",
    description: "The same crunchy wings with a hot red glaze.",
    details: { Serves: "1 to 2 people", "Spice level": "Hot" },
  },
];