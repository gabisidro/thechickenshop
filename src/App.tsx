import { useEffect } from "react"; // Runs code after the page changes
import { Route, Routes, useLocation } from "react-router-dom"; // Picks the page from the URL
import Footer from "@/components/Footer"; // Bottom line
import Header from "@/components/Header"; // Top bar
import CartPage from "@/pages/CartPage"; // Cart page
import NotFoundPage from "@/pages/NotFoundPage"; // Not found page
import ProductDetailPage from "@/pages/ProductDetailPage"; // Dish page
import ProductListPage from "@/pages/ProductListPage"; // Menu page

function App() { // The component
  const { pathname } = useLocation(); // The current URL, e.g. "/cart"
  useEffect(() => {
    window.scrollTo(0, 0); // Jump to the top...
  }, [pathname]); // ...each time the URL changes

  return (
    <>
      <Header /> {/* Outside Routes, so it's on every page */}
      <Routes> {/* Shows one page at a time */}
        <Route path="/" element={<ProductListPage />} /> {/* Page 1: menu */}
        <Route path="/products/:id" element={<ProductDetailPage />} /> {/* Page 2: detail, :id changes */}
        <Route path="/cart" element={<CartPage />} /> {/* Page 3: cart */}
        <Route path="*" element={<NotFoundPage />} /> {/* Anything else */}
      </Routes>
      <Footer /> {/* On every page too */}
    </>
  );
}

export default App; // Lets other files import it