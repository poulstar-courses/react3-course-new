import { useState } from "react";
import { FiMenu, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { Link, NavLink } from "react-router";
import Container from "./Container";
import { useCart } from "../context/CartContext";

// session 3
const navItems = [
  { title: "Shop", link: "/shop" },
  { title: "Blog", link: "/blog" },
  { title: "Our Story", link: "/about" },
  { title: "Contact", link: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { total } = useCart();

  return (
    <header className="bg-stone-50 relative z-50 border-b border-stone-200">
      <Container className="h-18 md:h-21 grid grid-cols-2 lg:grid-cols-3 items-center">
        <Link
          to="/"
          className="font-serif text-2xl md:text-3xl font-semibold tracking-[-1.5px] text-ink "
        >
          poul<span className="font-medium text-lime-800">star</span>.
        </Link>

        <nav
          className={`${menuOpen ? "flex" : "hidden"} justify-center absolute left-0 right-0 top-full flex-col gap-9 border-b border-stone-200 bg-stone-50 p-5 text-sm font-medium lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none `}
          onClick={() => setMenuOpen(false)}
        >
          {navItems.map((nav) => (
            <NavLink
              className={({ isActive }) =>
                isActive ? "underline underline-offset-8" : ""
              }
              to={nav.link}
              key={nav.link}
            >
              {nav.title}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3 lg:gap-5 text-xs lg:text-sm">
          <Link
            className="flex items-center gap-2 text-stone-600 hover:text-ink"
            to="/auth"
          >
            <FiUser />
          </Link>

          <Link
            className="flex items-center gap-1 text-stone-600 hover:text-ink"
            to="/cart"
          >
            <FiShoppingBag />

            <span className="size-5 grid place-items-center rounded-full bg-stone-200 text-[10px] font-normal mb-4">
              {total}
            </span>
          </Link>

          <button
            className="size-9 grid place-items-center text-lg text-ink lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </Container>
    </header>
  );
}
// end of session 3
