// The Cookiora catalogue. Prices are in Sri Lankan rupees (LKR).
// Server Actions read prices from here too, so an order is always priced at the listed price.

export type CategoryId =
  | "cookies"
  | "brownies"
  | "pastries"
  | "frappes"
  | "mojitos"
  | "cold"
  | "hot"
  | "cakes"
  | "boxes";

export type Category = { id: CategoryId; name: string; blurb: string };

export type Product = {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  image: string;
  blurb: string;
};

/** Product photos live in public/images/<id>.webp. */
const img = (id: string) => `/images/${id}.webp`;

export const CATEGORIES: Category[] = [
  { id: "cookies", name: "Cookies", blurb: "Thick, loaded and baked fresh." },
  { id: "brownies", name: "Brownies", blurb: "Fudgy squares, dressed up." },
  { id: "pastries", name: "Savoury", blurb: "For when sweet needs a break." },
  { id: "frappes", name: "Frappes", blurb: "Dessert, but drinkable." },
  { id: "mojitos", name: "Mojitos", blurb: "Fizzy, fruity, ice cold." },
  { id: "cold", name: "Cold drinks", blurb: "Iced and easy." },
  { id: "hot", name: "Hot drinks", blurb: "Warm cups, pink cups." },
  { id: "cakes", name: "Cake", blurb: "By the slice." },
  { id: "boxes", name: "Gift boxes", blurb: "Tied with a bow, ready to gift." },
];

type ProductInput = Omit<Product, "image">;

const CATALOGUE: ProductInput[] = [
  { id: "og-cookie", name: "OG Cookie", price: 250, category: "cookies", blurb: "The one that started it all." },
  { id: "double-choc-chip", name: "Double Chocolate Chip", price: 280, category: "cookies", blurb: "" },
  { id: "red-velvet-cookie", name: "Red Velvet Cookie", price: 280, category: "cookies", blurb: "" },
  { id: "brookies", name: "Brookies", price: 320, category: "cookies", blurb: "Half brownie, half cookie." },
  { id: "duo", name: "Duo", price: 320, category: "cookies", blurb: "Two doughs, one cookie." },
  { id: "hazelnut-lava", name: "Hazelnut Lava", price: 490, category: "cookies", blurb: "Molten hazelnut centre." },
  { id: "pistachio-royale", name: "Pistachio Royale", price: 490, category: "cookies", blurb: "" },
  { id: "lotus-luxe", name: "Lotus Luxe", price: 490, category: "cookies", blurb: "" },
  { id: "velvet-blanc", name: "Velvet Blanc", price: 490, category: "cookies", blurb: "" },
  { id: "mini-cookie-dipper", name: "Mini Cookie Dipper", price: 990, category: "cookies", blurb: "20 mini cookies with a dip." },
  { id: "brownie-classic", name: "Classic Brownie", price: 200, category: "brownies", blurb: "" },
  { id: "brownie-ganache", name: "Ganache Brownie", price: 250, category: "brownies", blurb: "" },
  { id: "brownie-pistachio", name: "Pistachio Brownie", price: 290, category: "brownies", blurb: "" },
  { id: "brownie-nutella", name: "Nutella Brownie", price: 290, category: "brownies", blurb: "" },
  { id: "brownie-nutty", name: "Nutty Brownie", price: 290, category: "brownies", blurb: "" },
  { id: "brownie-almond", name: "Almond Brownie", price: 290, category: "brownies", blurb: "" },
  { id: "brownie-strawberry", name: "Strawberry Brownie", price: 290, category: "brownies", blurb: "" },
  { id: "garlic-cheese-bomb", name: "Garlic Cheese Bomb", price: 350, category: "pastries", blurb: "Not missing. Just unmissable." },
  { id: "cheesy-chicken-pizza", name: "Cheesy Chicken Pizza", price: 350, category: "pastries", blurb: "" },
  { id: "korean-cheese-rolls", name: "Korean Cheese Rolls", price: 350, category: "pastries", blurb: "" },
  { id: "cheesy-chicken-pull", name: "Cheesy Chicken Pull", price: 350, category: "pastries", blurb: "" },
  { id: "butter-sausage-roll", name: "Butter Sausage Roll", price: 350, category: "pastries", blurb: "" },
  { id: "bread-boat", name: "Bread Boat", price: 300, category: "pastries", blurb: "" },
  { id: "frappe-brownie", name: "Brownie Frappe", price: 890, category: "frappes", blurb: "" },
  { id: "frappe-og-cookie", name: "OG Cookie Frappe", price: 890, category: "frappes", blurb: "" },
  { id: "frappe-double-chocolate", name: "Double Chocolate Frappe", price: 890, category: "frappes", blurb: "" },
  { id: "frappe-red-velvet", name: "Red Velvet Frappe", price: 890, category: "frappes", blurb: "" },
  { id: "frappe-nutella", name: "Nutella Frappe", price: 1190, category: "frappes", blurb: "" },
  { id: "mojito-passion", name: "Passion Mojito", price: 500, category: "mojitos", blurb: "" },
  { id: "mojito-strawberry", name: "Strawberry Mojito", price: 500, category: "mojitos", blurb: "" },
  { id: "mojito-blue-curacao", name: "Blue Curacao Mojito", price: 500, category: "mojitos", blurb: "" },
  { id: "cloudy-lemonade", name: "Cloudy Lemonade", price: 500, category: "mojitos", blurb: "" },
  { id: "iced-coffee", name: "Iced Coffee", price: 450, category: "cold", blurb: "" },
  { id: "iced-americano", name: "Iced Americano", price: 550, category: "cold", blurb: "" },
  { id: "iced-latte", name: "Iced Latte", price: 600, category: "cold", blurb: "" },
  { id: "cold-chocolate", name: "Cold Chocolate", price: 650, category: "cold", blurb: "" },
  { id: "espresso", name: "Espresso", price: 490, category: "hot", blurb: "" },
  { id: "americano", name: "Americano", price: 550, category: "hot", blurb: "" },
  { id: "hot-chocolate", name: "Hot Chocolate", price: 590, category: "hot", blurb: "" },
  { id: "cappuccino", name: "Cappuccino", price: 590, category: "hot", blurb: "" },
  { id: "cake-og-ganache", name: "OG Chocolate Ganache", price: 790, category: "cakes", blurb: "" },
  { id: "cake-tresleches", name: "Tresleches", price: 690, category: "cakes", blurb: "" },
  { id: "box-brownie", name: "Assorted Brownie Box", price: 4200, category: "boxes", blurb: "16 brownies: pistachio, lotus, ganache and almond." },
  { id: "box-cookie", name: "Cookie Lovers Box", price: 2600, category: "boxes", blurb: "Six loaded cookies, one of each favourite." },
  { id: "box-savoury", name: "Savoury Party Box", price: 3900, category: "boxes", blurb: "12 warm savoury bites for sharing." },
];

export const PRODUCTS: Product[] = CATALOGUE.map((p) => ({ ...p, image: img(p.id) }));

const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

export function getProduct(id: string): Product | undefined {
  return BY_ID.get(id);
}

export function productsIn(category: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

/** Site photos that are not products, also in public/images. */
export const SITE_IMAGES = {
  hero: "/images/hero-boxes.webp",
  storyBake: "/images/story-bake.webp",
  storyCafe: "/images/story-cafe.webp",
  celebration: "/images/celebration.webp",
} as const;
