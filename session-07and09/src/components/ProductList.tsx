import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import useFetch from "../hooks/useFetch";
import type { Product } from "../types";
import Container from "./Container";
import Loading from "./Loading";
import ProductCard from "./ProductCard";
import "swiper/css";
import "swiper/css/navigation";

// session 7 & 9

type ProductResponse = { products: Product[] };

export default function ProductList() {
  const { data, loading, error } = useFetch<ProductResponse>(
    "https://dummyjson.com/products?limit=16",
  );

  return (
    <Container className="min-w-0 overflow-hidden py-20 max-sm:py-14">
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <span className="mb-3 block text-[9px] font-semibold uppercase tracking-widest text-stone-500">
            Made for the everyday
          </span>

          <h2 className="my-0 font-serif text-3xl font-medium leading-tight tracking-tight text-ink md:text-4xl">
            THE GOOD STUFF
          </h2>
        </div>

        <Link className="text-sm text-green-800 hover:underline" to="/shop">
          Shop everything <FiArrowUpRight className="inline" />
        </Link>
      </div>

      {loading && <Loading />}

      {error && <p>{error}</p>}

      {data?.products && (
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={18}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            900: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          className="w-full max-w-full overflow-hidden"
        >
          {data?.products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </Container>
  );
}
// end of session 7 & 9
