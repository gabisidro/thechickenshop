export type Shop = "Andok's" | "Jollibee" | "Mang Inasal" | "Chooks-to-Go" | "Max's" | "Bonchon"; // The partner shops
export type Style = "Roasted" | "Fried" | "Grilled" | "Wings"; // How the chicken is cooked

export interface Product { // The shape of ONE chicken dish
  id: string; // Used in the URL: /products/andoks-whole
  name: string; // Shown on the card and page
  shop: Shop; // Which shop cooks it (must be on the list above)
  style: Style; // Must be one of the 4 styles
  price: number; // In pesos
  stock: number; // How many are left today
  description: string; // Paragraph on the detail page
  image: string; // File in /public, e.g. "/images/roast.svg"
  details: Record<string, string>; // Label + value pairs, e.g. Serves: "4 people"
}

export interface CartItem { // One line in the cart
  product: Product; // Which dish
  quantity: number; // How many of it
}

export interface CartState { // Everything the cart store holds and can do
  items: CartItem[]; // The cart lines
  addItem: (product: Product, quantity?: number) => void; // Add it, or add more of it
  removeItem: (productId: string) => void; // Take one line out
  updateQuantity: (productId: string, quantity: number) => void; // Set an exact number
  clearCart: () => void; // Empty the cart
}