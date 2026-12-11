import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
