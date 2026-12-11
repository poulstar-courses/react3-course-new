import { useState } from "react";
import { BsBag, BsBagCheckFill } from "react-icons/bs";
import { FiArrowLeft, FiStar } from "react-icons/fi";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import Container from "../components/Container";
import Loading from "../components/Loading";
import ProductList from "../components/ProductList";
import useFetch from "../hooks/useFetch";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

// session 15
export default function ShopPage() {
  const [active, setActive] = useState(0);
  const { id } = useParams();
  const {
    data: product,
    loading,
    error,
  } = useFetch<Product>(`https://dummyjson.com/products/${id}`);

  // session 16
  const { addToCart, items } = useCart();

  const isInCart = items.some((item) => item.product.id === product?.id);
  // end of session 16

  if (loading) return <Loading />;

  if (error || !product)
    return (
      <Container className="text-center mt-20 space-y-6">
        <p className="text-sm">{error || "This piece could not be found."}</p>
        <Button link="/shop" title="Back to shop" />
      </Container>
    );

  return (
    <>
      <Container>
        <Link
          className="my-6 flex items-center gap-2 text-sm text-stone-600"
          to="/shop"
        >
          <FiArrowLeft /> Back to the shop
        </Link>

        <div className="grid gap-10 pb-16 lg:grid-cols-2">
          <section>
            <div className="overflow-hidden bg-stone-100 h-130">
              <img
                className="h-full w-full object-contain p-5 mix-blend-multiply"
                src={product.images[active]}
                alt={product.title}
              />
            </div>

            <div className="mt-3 flex gap-2">
              {product.images.map((src, i) => (
                <button
                  className={`size-14 overflow-hidden bg-stone-100 p-1 sm:size-16 ${active === i ? "border border-green-800" : "border border-transparent"}`}
                  key={src}
                  onClick={() => setActive(i)}
                >
                  <img
                    className="h-full w-full object-contain"
                    src={src}
                    alt={`${product.title}`}
                  />
                </button>
              ))}
            </div>
          </section>

          <section className="pt-3 lg:pt-10">
            <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone-500">
              {product.category}
            </span>

            <h1 className="my-4 font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
              {product.title}
            </h1>

            <div className="flex items-center gap-2 text-sm text-amber-700">
              <FiStar fill="currentColor" /> {product.rating}
              <span>{product.stock} in stock</span>
            </div>

            <div className="my-6 text-xl font-medium text-ink">
              ${product.price.toFixed(2)}
            </div>

            <p className="my-3 text-sm leading-7 text-stone-600">
              {product.description}
            </p>

            <button
              className="mt-5 inline-flex w-full items-center justify-center px-6 py-4 text-white bg-ink"
              // session 16
              onClick={() => addToCart(product)}
              disabled={isInCart}
              // end of session 16
            >
              <span className="flex items-center gap-2">
                {isInCart ? (
                  <>
                    <BsBagCheckFill className="inline" /> Already in bag
                  </>
                ) : (
                  <>
                    <BsBag className="inline" /> Add to bag
                  </>
                )}
              </span>
            </button>
          </section>
        </div>
      </Container>

      <ProductList />
    </>
  );
}
// end of session 15
