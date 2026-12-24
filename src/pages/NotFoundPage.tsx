import { Link } from "react-router-dom"; // Page links
import { buttonVariants } from "@/components/ui/button"; // Button look for a link

function NotFoundPage() { // The component
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 text-center">
      <h1 className="font-display text-5xl">Page not found</h1> {/* Clear message */}
      <p className="mt-2 mb-6 text-muted-foreground">That page or dish doesn't exist.</p> {/* What went wrong */}
      <Link to="/" className={buttonVariants()}>Back to menu</Link> {/* Always give a way out */}
    </main>
  );
}

export default NotFoundPage; // Lets other files import it