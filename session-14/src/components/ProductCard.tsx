import { Link } from "react-router";
import type { Product } from "../types";

// session 7 & 9
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="min-w-0">
      <Link
        to={`/shop/${product.id}`}
        className="group relative block h-[clamp(150px,24vw,310px)] overflow-hidden bg-stone-100"
      >
        <img
          className="h-full w-full object-contain p-5 mix-blend-multiply transition duration-500 group-hover:scale-110"
          src={product.thumbnail}
          alt={product.title}
        />
      </Link>

      <div className="flex items-start justify-between py-3">
        <section>
          <Link
            to={`/shop/${product.id}`}
            className="mb-1 block max-w-full text-xs sm:text-sm font-medium text-ink "
          >
            {product.title}
          </Link>
          <span className="block text-xs capitalize text-stone-500">
            {product.category}
          </span>
        </section>

        <section className="flex shrink-0 items-center gap-1 text-sm text-ink sm:gap-2">
          ${product.price.toFixed(2)}
        </section>
      </div>
    </article>
  );
}
// session 7 & 9
