import { BrowserRouter, Route, Routes } from "react-router";
import CartPage from "./pages/Cart";
import ShopPage from "./pages/ShopPage";
import Shop from "./pages/Shop";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPage from "./pages/BlogPage";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Protected from "./pages/Protected";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <BrowserRouter>
      {/* session 16 */}
      <CartProvider>
        {/* end of session 16 */}

        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />

            {/* session 2 */}
            <Route path="/about" element={<About />} />
            {/* end of session 2 */}

            {/* session 4 */}
            <Route path="/contact" element={<Contact />} />
            {/* end of session 4 */}

            {/* session 6 */}
            <Route path="/blog" element={<Blog />} />
            {/* end of session 6 */}

            {/* session 8 */}
            <Route path="/blog/:id" element={<BlogPage />} />
            {/* end of session 8 */}

            {/* session 12 */}
            <Route path="/auth" element={<Auth />} />
            <Route path="/protected" element={<Protected />} />
            {/* end of session 12 */}

            {/* session 13 */}
            <Route path="/shop" element={<Shop />} />
            {/* end of session 13 */}

            {/* session 15 */}
            <Route path="/shop/:id" element={<ShopPage />} />
            {/* end of session 15 */}

            {/* session 16 */}
            <Route path="/cart" element={<CartPage />} />
            {/* end of session 16 */}

            {/* session 10 */}
            <Route path="*" element={<NotFound />} />
            {/* end of session 10 */}
          </Route>
        </Routes>

        {/* session 16 */}
      </CartProvider>
      {/* end of session 16 */}
    </BrowserRouter>
  );
}
