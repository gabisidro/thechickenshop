import { Link } from "react-router-dom"; // To open the detail page
import { Badge } from "@/components/ui/badge"; // Cooking style label
import { Button } from "@/components/ui/button"; // Add to cart button
import { Card, CardContent, CardFooter } from "@/components/ui/card"; // The card frame
import { formatPeso } from "@/lib/format"; // Adds the ₱ sign
import { useCartStore } from "@/store/cartStore"; // The cart
import type { Product } from "@/types"; // Shape of the prop

interface ProductCardProps { // What this component needs from its parent
  product: Product; // One dish
}

function ProductCard({ product }: ProductCardProps) { // The component
  const addItem = useCartStore((state) => state.addItem); // Take only the "add" action

  return (
    <Card className="overflow-hidden pt-0"> {/* pt-0 lets the picture touch the top edge */}
      <Link to={`/products/${product.id}`}> {/* Click the picture to open the dish */}
        <img src={product.image} alt={product.name} className="aspect-4/3 w-full bg-muted object-cover" /> {/* Same shape on every card */}
      </Link>
      <CardContent className="flex-1 space-y-2"> {/* flex-1 lines up all the footers */}
        <p className="text-sm text-muted-foreground">{product.shop}</p> {/* Which shop cooks it */}
        <h2 className="font-display text-2xl"> {/* Bebas Neue title */}
          <Link to={`/products/${product.id}`}>{product.name}</Link> {/* Click the name to open the dish */}
        </h2>
        <Badge variant="secondary">{product.style}</Badge> {/* Roasted, Fried, Grilled or Wings */}
        {product.stock <= 3 && <p className="text-sm font-medium text-red-600">Only {product.stock} left</p>} {/* Shows only when stock is low */}
      </CardContent>
      <CardFooter className="justify-between"> {/* Price left, button right */}
        <span className="font-bold">{formatPeso(product.price)}</span> {/* Price */}
        <Button onClick={() => addItem(product)}>Add to cart</Button> {/* Runs the Zustand action */}
      </CardFooter>
    </Card>
  );
}

export default ProductCard; // Lets other files import it