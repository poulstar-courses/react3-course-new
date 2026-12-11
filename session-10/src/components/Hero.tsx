import Button from "./Button";

// session 5
export default function Hero() {
  return (
    <section className="grid min-w-0 bg-stone-100 md:grid-cols-2">
      <div className="flex min-w-0 flex-col items-start justify-center px-7 py-16 md:px-12 lg:px-24">
        <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[.18em] text-stone-500">
          A little more intentional
        </span>

        <h1 className="my-5 font-serif text-5xl font-medium leading-[1.05] tracking-tight text-ink md:text-6xl lg:text-[76px]">
          Good things for
          <br />
          <em className="font-serif font-medium text-stone-500">
            everyday living.
          </em>
        </h1>

        <p className="mb-7 max-w-sm text-sm leading-7 text-stone-600 md:text-[15px]">
          Useful, beautiful pieces chosen to bring a little more ease to your
          everyday.
        </p>

        <Button title="Explore the collection" link="/shop" />

        <div className="mt-12 text-[9px] uppercase tracking-[.15em] text-stone-500">
          A considered edit · Made to be lived with
        </div>
      </div>

      <div className="relative min-h-95 min-w-0 overflow-hidden md:min-h-145">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero.jpg"
          alt="Hero image"
        />
      </div>
    </section>
  );
}
// end of session 5
