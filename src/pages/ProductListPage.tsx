import { useState } from "react"; // For the filter only. The cart never uses useState
import ProductCard from "@/components/ProductCard"; // One card per product
import { Button } from "@/components/ui/button"; // Filter buttons
import { products, shops } from "@/data/products"; // The data
import type { Shop } from "@/types"; // The allowed shop names

function ProductListPage() { // The component
  const [filter, setFilter] = useState<Shop | "All">("All"); // Which filter is on
  const shown = products.filter((product) => filter === "All" || product.shop === filter); // Keep only the matches

  return (
    <main>
      <section className="bg-amber-400 text-black"> {/* Yellow band across the whole page */}
        <div className="mx-auto max-w-6xl px-4 py-12"> {/* Keeps the text lined up with the grid */}
          <h1 className="font-display text-6xl md:text-8xl">All the chicken. One cart.</h1> {/* Bigger on desktop */}
          <p className="mt-2 text-lg">Mix roasted, fried, grilled and wings from six shops in one order.</p> {/* Short intro */}
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-12"> {/* Everything below, centred */}
        <div className="my-6 flex flex-wrap gap-2"> {/* flex-wrap: buttons drop to a new line on phones */}
          {(["All", ...shops] as const).map((name) => ( // "All" plus the 6 shops
            <Button key={name} variant={name === filter ? "default" : "outline"} aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name}
            </Button>
          ))}
        </div>

        <section aria-label="Products" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"> {/* 1, then 2, then 4 columns */}
          {shown.map((product) => (
            <ProductCard key={product.id} product={product} /> // key helps React track each card
          ))}
        </section>
      </div>
    </main>
  );
}

export default ProductListPage; // Lets other files import it