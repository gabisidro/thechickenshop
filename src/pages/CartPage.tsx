import { Link } from "react-router-dom"; // Page links
import QuantityPicker from "@/components/QuantityPicker"; // Same control as the detail page
import { Button, buttonVariants } from "@/components/ui/button"; // shadcn Button
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // shadcn Card parts
import { Separator } from "@/components/ui/separator"; // shadcn thin line
import { formatPeso } from "@/lib/format"; // Adds the ₱ sign
import { useCartStore } from "@/store/cartStore"; // All cart data comes from here

function CartPage() { // The component
  const { items, updateQuantity, removeItem, clearCart } = useCartStore(); // The lines and the 3 actions
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0); // Price x quantity, added up
  const delivery = subtotal >= 1000 ? 0 : 59; // Free from ₱1,000

  if (items.length === 0) { // Empty state: say what to do next
    return (
      <main className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h1 className="font-display text-5xl">Your cart is empty</h1> {/* Clear message */}
        <p className="mt-2 mb-6 text-muted-foreground">Pick a roast, a bucket or some wings to get started.</p> {/* What to do next */}
        <Link to="/" className={buttonVariants()}>See the menu</Link> {/* A link that looks like a Button */}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-5xl">Your cart</h1> {/* Page title */}

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-3"> {/* Stacked on phones, 3 columns on desktop */}
        <section aria-label="Cart items" className="lg:col-span-2"> {/* The list takes 2 of the 3 */}
          <ul className="divide-y"> {/* divide-y draws a line between rows */}
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex flex-wrap items-center gap-4 py-4">
                <img src={product.image} alt={product.name} className="size-20 rounded-lg bg-muted object-cover" /> {/* Small square picture */}
                <div className="min-w-40 flex-1"> {/* Name and price fill the space */}
                  <h2 className="font-display text-2xl">
                    <Link to={`/products/${product.id}`}>{product.name}</Link> {/* Click the name to open the dish */}
                  </h2>
                  <p className="text-sm text-muted-foreground">{product.shop}</p> {/* Which shop it's from */}
                  <p>{formatPeso(product.price * quantity)}</p> {/* Total for this line */}
                </div>
                <QuantityPicker quantity={quantity} onChange={(next) => updateQuantity(product.id, next)} min={0} max={product.stock} /> {/* Going to 0 removes it */}
                <Button variant="ghost" onClick={() => removeItem(product.id)}>Remove</Button> {/* Takes this dish out */}
              </li>
            ))}
          </ul>
          <Button variant="outline" className="mt-4" onClick={clearCart}>Clear cart</Button> {/* Empties everything */}
        </section>

        <Card> {/* Order summary, 1 of the 3 columns */}
          <CardHeader>
            <CardTitle>Order summary</CardTitle> {/* Box title */}
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatPeso(subtotal)}</span></p> {/* Food only */}
            <p className="flex justify-between"><span>Delivery</span><span>{delivery === 0 ? "Free" : formatPeso(delivery)}</span></p> {/* Free or ₱59 */}
            <Separator />
            <p className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatPeso(subtotal + delivery)}</span></p> {/* Food plus delivery */}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default CartPage; // Lets other files import it