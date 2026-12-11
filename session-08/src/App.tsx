import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPage from "./pages/BlogPage";

export default function App() {
  return (
    <BrowserRouter>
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

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
