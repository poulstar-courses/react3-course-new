import { BiCopyright } from "react-icons/bi";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";
import Container from "./Container";

// session 11
export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-white md:py-14">
      <Container className="grid gap-9 pb-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12 lg:pb-12">
        <div className="flex flex-col items-start gap-3 text-sm text-stone-200 sm:col-span-2 lg:col-span-1">
          <Link to="/" className="font-serif text-3xl text-white">
            poulstar.
          </Link>

          <p className="my-0 max-w-xs text-xs leading-6 text-stone-300">
            Considered essentials for a life well lived.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 text-xs text-stone-300">
          <b className="mb-2 text-xs text-white">Explore</b>
          <Link to="/shop">Shop all</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">Our story</Link>
        </div>

        <div className="flex flex-col items-start gap-3 text-xs text-stone-300">
          <b className="mb-2 text-xs text-white">Help</b>
          <Link to="/contact">Contact</Link>
          <Link to="/cart">Your bag</Link>
          <Link to="/login">Account</Link>
        </div>

        <div className="flex flex-col items-start gap-3 text-sm text-stone-200 col-span-2">
          <b className="mb-2 text-xs text-white">Stay in the know</b>

          <p className="my-0 max-w-xs text-xs leading-6 text-stone-300">
            Notes on good things, delivered occasionally.
          </p>

          <form
            className="mt-2 flex w-full border-b border-stone-500 focus-within:border-stone-200"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks for joining us!");
            }}
          >
            <input
              className="min-w-0 flex-1 bg-transparent py-3 text-xs text-white outline-none placeholder:text-stone-400"
              type="email"
              placeholder="Your email address"
              required
            />

            <button className="px-3 text-xs text-white hover:text-lime-800">
              Join <FiArrowUpRight className="inline" />
            </button>
          </form>
        </div>
      </Container>

      <Container className="text-center gap-1 border-t border-forest pt-4 text-[10px] text-stone-300">
        <BiCopyright className="inline" /> {new Date().getFullYear()} Poulstar Studio
      </Container>
    </footer>
  );
}
// session 11
