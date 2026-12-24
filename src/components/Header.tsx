import { Link } from "react-router-dom"; // Changes page without reloading
import { Badge } from "@/components/ui/badge"; // shadcn Badge
import { buttonVariants } from "@/components/ui/button"; // shadcn Button's look, for links
import { useCartStore } from "@/store/cartStore"; // The cart

function Header() { // The component
  const items = useCartStore((state) => state.items); // Watch the cart lines
  const count = items.reduce((sum, item) => sum + item.quantity, 0); // Add up every quantity

  return (
    <header className="sticky top-0 z-10 border-b bg-background"> {/* Stays at the top when you scroll */}
        <nav className="mx-auto flex max-w-6xl items-center px-4 py-3 sm:gap-2"> {/* Logo left, links right. Gaps only on wider screens */}
        <Link to="/" className="mr-auto font-bold sm:text-xl">theChickenShop</Link> {/* mr-auto pushes the links right. Bigger logo from 640px */}
        <Link to="/" className={buttonVariants({ variant: "ghost" })}>Menu</Link> {/* A link that looks like a Button */}
        <Link to="/cart" className={buttonVariants({ variant: "ghost" })}>
          Cart <Badge className="bg-red-600 text-white">{count}</Badge> {/* Live number from Zustand */}
        </Link>
      </nav>
    </header>
  );
}

export default Header; // Lets other files import it