import { useState } from "react";
import useFetch from "../hooks/useFetch";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";
import Container from "../components/Container";
import Loading from "../components/Loading";
import Banner from "../components/Banner";

// session 13
type Products = { products: Product[]; total: number };

export default function Shop() {
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const base =
    category === "All"
      ? "https://dummyjson.com/products"
      : `https://dummyjson.com/products/category/${category}`;

  const limit = 40;
  const skip = (page - 1) * limit;

  const { data, loading, error } = useFetch<Products>(
    `${base}?limit=${limit}&skip=${skip}`,
  );

  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / limit);

  return (
    <Container>
      <Banner
        content={{
          subTitle: "A THOUGHTFUL COLLECTION",
          title: "Shop the edit.",
          body: "Useful, beautiful pieces for a home that feels like yours.",
        }}
      />

      <div className="mb-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-y border-stone-200 py-3">
        {["All", "beauty", "womens-dresses", "mens-shoes", "mens-watches"].map(
          (cat) => (
            <button
              className={`capitalize px-4 py-1 rounded-full border transition-all cursor-pointer text-gray-600 ${cat === category ? "bg-ink text-white" : "border-gray-200"}`}
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              key={cat}
              disabled={loading}
            >
              {cat.split("-").join(" ")}
            </button>
          ),
        )}
      </div>

      {data?.products.length === 0 && error && (
        <div className="py-16 text-center">
          <h2 className="my-4 font-serif text-3xl leading-tight text-ink">
            No pieces found
          </h2>
          <p className="my-3 text-sm leading-7 text-stone-600">
            Try another search or category.
          </p>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : (
        data?.products && (
          <>
            <div className="grid grid-cols-2 gap-x-3 gap-y-24 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
              {data?.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 my-10 flex-wrap">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNumber) => (
                    <button
                      className={`w-10 h-10 rounded-lg border transition-all cursor-pointer border-gray-300 ${pageNumber === page ? "bg-forest text-white" : ""}`}
                      onClick={() => setPage(pageNumber)}
                      disabled={loading}
                      key={pageNumber}
                    >
                      {pageNumber}
                    </button>
                  ),
                )}
              </div>
            )}
          </>
        )
      )}
    </Container>
  );
}
// end of session 13
