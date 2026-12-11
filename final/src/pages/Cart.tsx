import { CiSquareMinus, CiSquarePlus } from "react-icons/ci";
import { FaCircleXmark } from "react-icons/fa6";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";
import Container from "../components/Container";
import { useCart } from "../context/CartContext";

// session 16
export default function Cart() {
  const { items, count, total, setQuantity, removeFromCart, clearCart } =
    useCart();

  return (
    <Container className="my-12">
      {items.length === 0 && (
        <div className="py-16 text-center">
          <span className="mb-3 block text-3xl text-stone-500">✳</span>
          <h2 className="my-4 font-serif text-3xl leading-tight text-ink">
            Your bag is taking a breather.
          </h2>
          <p className="my-3 text-sm leading-7 text-stone-600">
            There are plenty of good things waiting to be found.
          </p>
          <Link
            className="inline-flex items-center justify-center bg-ink px-6 py-4 text-sm text-white"
            to="/shop"
          >
            Browse the collection <FiArrowUpRight />
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <div className="grid gap-8 pb-16 lg:grid-cols-[1.6fr_1fr]">
          <section className="min-w-0">
            <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-stone-300 pb-3 text-[10px] uppercase tracking-widest text-stone-500">
              <span>ITEM</span>
              <span>QUANTITY</span>
              <span>PRICE</span>
            </div>

            {items.map(({ product, quantity }) => (
              <div
                className="grid grid-cols-[minmax(0,1fr)_auto_auto] max-sm:grid-cols-1 items-center gap-8 border-b border-stone-200 py-4"
                key={product.id}
              >
                <Link
                  to={`/shop/${product.id}`}
                  className="flex min-w-0 items-center gap-3"
                >
                  <img
                    className="size-20 shrink-0 bg-stone-100 object-cover max-sm:size-14"
                    src={product.thumbnail}
                    alt={product.title}
                  />

                  <span>
                    <b className="block truncate text-xs font-medium text-ink">
                      {product.title}
                    </b>

                    <small className="mt-1 block text-[10px] capitalize text-stone-500">
                      {product.category}
                    </small>
                  </span>
                </Link>

                <div className="flex items-center gap-5 text-sm">
                  <button
                    className="cursor-pointer active:scale-110 transition duration-75 text-ink"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                  >
                    <CiSquareMinus size={25} />
                  </button>

                  <span className="underline underline-offset-2">
                    {quantity}
                  </span>

                  <button
                    className="cursor-pointer active:scale-110 transition duration-75 text-ink"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                  >
                    <CiSquarePlus size={25} />
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm max-sm:col-start-2 max-sm:row-start-2">
                  <span>${(product.price * quantity).toFixed(2)}</span>

                  <button
                    className="cursor-pointer"
                    onClick={() => removeFromCart(product.id)}
                  >
                    <FaCircleXmark className="text-ink" size={20} />
                  </button>
                </div>
              </div>
            ))}

            <button
              className="mt-4 text-sm text-stone-600 underline"
              onClick={clearCart}
            >
              Clear your bag
            </button>
          </section>

          <aside className="h-fit bg-stone-100 p-6">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone-500">
              THE TOTAL
            </span>

            <div className="flex justify-between border-b border-stone-300 py-3 text-xs">
              <span>Total items</span>
              <b>{count}</b>
            </div>

            <div className="flex justify-between border-b border-stone-300 py-3 text-xs">
              <span>Subtotal</span>
              <b>${total.toFixed(2)}</b>
            </div>

            <button
              className="mt-5 inline-flex w-full items-center justify-center bg-ink px-6 py-4 text-sm text-white"
              onClick={() => alert("Your purchase successfully done.")}
            >
              Continue to checkout <FiArrowUpRight />
            </button>

            <small className="my-4 block text-center text-[10px] text-stone-500">
              Secure checkout · Easy returns within 30 days
            </small>

            <Link
              to="/shop"
              className="block text-center text-xs text-green-800 hover:underline"
            >
              <FiArrowLeft className="inline" /> Keep browsing
            </Link>
          </aside>
        </div>
      )}
    </Container>
  );
}
// end of session 16
