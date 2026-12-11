import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

// session 14
export default function Info() {
  return (
    <section className="grid bg-forest text-white md:grid-cols-2 mb-30 shadow-2xl shadow-forest/30">
      <div className="self-center px-7 py-12 md:px-16 lg:px-24">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-lime-100">
          THE POULSTAR APPROACH
        </span>
        <h2 className="my-5 font-serif text-4xl font-medium leading-tight tracking-tight md:text-5xl">
          Objects that earn
          <br />
          their place.
        </h2>
        <p className="mb-7 max-w-sm text-sm leading-7 text-stone-200">
          We look for the pieces that make daily rituals feel a bit more special
          — made thoughtfully, chosen to last.
        </p>
        <Link
          className="inline-flex items-center bg-stone-200 px-5 py-4 text-xs text-ink transition hover:bg-white"
          to="/about"
        >
          Get to know us <FiArrowUpRight />
        </Link>
      </div>
      <div className="h-72 md:h-auto">
        <img
          className="h-full w-full object-cover"
          src="/about.jpg"
          alt="About image"
        />
      </div>
    </section>
  );
}
// end of session 14

