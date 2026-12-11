import { BrowserRouter, Route, Routes } from "react-router";
import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import About from "./pages/About";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />

          {/* session 2 */}
          <Route path="/about" element={<About />} />
          {/* end of session 2 */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
