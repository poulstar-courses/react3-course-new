import { Outlet } from "react-router";
import Header from "./../components/Header";
import Footer from "../components/Footer";

export default function AppLayout() {
  return (
    <>
      {/* session 3 */}
      <Header />
      {/* end of session 3 */}
      <main className="min-h-screen">
        <Outlet />
      </main>
      {/* session 11 */}
      <Footer />
      {/* end of session 11 */}
    </>
  );
}
