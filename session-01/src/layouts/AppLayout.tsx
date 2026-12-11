import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <>
      <header></header>
      <main className="min-h-screen">
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
}
