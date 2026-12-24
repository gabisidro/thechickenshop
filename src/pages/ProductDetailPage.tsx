import { useState } from "react"; // For the number you are about to add
import { Link, useParams } from "react-router-dom"; // useParams reads the :id from the URL
import QuantityPicker from "@/components/QuantityPicker"; // The − 1 + control
import { Badge } from "@/components/ui/badge"; // shadcn Badge
import { Button } from "@/components/ui/button"; // shadcn Button
import { Separator } from "@/components/ui/separator"; // A thin line
import { products } from "@/data/products"; // The menu data
import { formatPeso } from "@/lib/format"; // Adds the ₱ sign
import NotFoundPage from "@/pages/NotFoundPage"; // For ids that don't exist
import { useCartStore } from "@/store/cartStore"; // The shared cart

function ProductDetailPage() { // The component
  const { id } = useParams(); // /products/andoks-whole gives "andoks-whole"
  const [quantity, setQuantity] = useState(1); // Starts at 1
  const addItem = useCartStore((state) => state.addItem); // The add action
  const product = products.find((item) => item.id === id); // Look up the dish

  if (!product) return <NotFoundPage />; // Wrong id? Show the not found page

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/" className="text-sm underline">Back to menu</Link> {/* Way back */}

      <article className="mt-4 grid gap-8 md:grid-cols-2"> {/* Stacked on phones, side by side on desktop */}
        <img src={product.image} alt={product.name} className="aspect-4/3 w-full rounded-xl bg-muted object-cover" /> {/* Big picture */}

        <div>
          <p className="text-muted-foreground">From {product.shop}</p> {/* Which shop cooks it */}
          <h1 className="font-display text-5xl">{product.name}</h1> {/* Dish name */}
          <p className="text-2xl font-bold">{formatPeso(product.price)}</p> {/* Price */}
          <Badge variant="secondary">{product.style}</Badge> {/* Roasted, Fried, Grilled or Wings */}
          <p className="mt-4 text-muted-foreground">{product.description}</p> {/* Description */}
          <Separator className="my-6" /> {/* Line before the details */}

          <dl className="space-y-2 text-sm"> {/* dl = a list of label + value */}
            {Object.entries(product.details).map(([label, value]) => ( // One row per detail
              <div key={label} className="flex justify-between">
                <dt className="text-muted-foreground">{label}</dt> {/* Label, e.g. Serves */}
                <dd>{value}</dd> {/* Value, e.g. 4 people */}
              </div>
            ))}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Left today</dt> {/* Stock label */}
              <dd>{product.stock}</dd> {/* Stock number */}
            </div>
          </dl>

          <div className="mt-6 flex items-center gap-4"> {/* Picker and button in a row */}
            <QuantityPicker quantity={quantity} onChange={setQuantity} min={1} max={product.stock} /> {/* From 1 up to the stock */}
            <Button onClick={() => addItem(product, quantity)}>Add to cart</Button> {/* Adds the chosen number */}
          </div>
        </div>
      </article>
    </main>
  );
}

export default ProductDetailPage; // Lets other files import it