import { Outlet } from "react-router";
import Header from "./../components/Header";

export default function AppLayout() {
  return (
    <>
      {/* session 3 */}
      <Header />
      {/* end of session 3 */}
      <main className="min-h-screen">
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
}
