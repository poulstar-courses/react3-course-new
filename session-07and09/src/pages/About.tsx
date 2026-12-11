import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";
import Banner from "../components/Banner";

// session 2
const abouts = [
  {
    title: "Choose with care",
    description:
      "Every piece is selected for its purpose, character, and the way it makes a space feel.",
  },
  {
    title: "Keep it for longer",
    description:
      "We look for lasting materials and thoughtful design that gets better with everyday use.",
  },
  {
    title: "Enjoy the ordinary",
    description:
      "Little rituals matter. The right everyday object can make them a joy.",
  },
];

export default function About() {
  return (
    <div className="container mx-auto px-6 md:px-20">
      {/* session 5 */}
      <Banner
        content={{
          subTitle: "A NOTE ABOUT US",
          title: "Thoughtful things. Thoughtfully chosen.",
          body: "Poulstar is a small independent shop for people who believe everyday things deserve a little more consideration.",
        }}
      />
      {/* end of session 5 */}

      <figure className="h-70 sm:h-90 md:h-115 overflow-hidden bg-stone-100 ">
        <img
          className="h-full w-full object-cover"
          src="/about.jpg"
          alt="About image"
        />
      </figure>

      <section className="grid md:grid-cols-2 gap-6 md:gap-16 py-16 md:py-20">
        <div className="md:pt-2">
          <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.2rem] text-stone-500">
            OUR POINT OF VIEW
          </span>
          <h2 className="my-4 font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
            Less, but with more meaning.
          </h2>
        </div>

        <div>
          <p className="my-0 mb-5 text-sm leading-7 text-stone-600 md:text-[15px]">
            We started Poulstar with a simple question: what if the things we
            reach for every day felt a little more special? Our answer is an
            evolving collection of useful, lasting objects made with care.
          </p>
          <p className="my-0 text-sm leading-7 text-stone-600 md:text-[15px]">
            We believe good design is quiet. It doesn't need to shout. It just
            needs to work beautifully, feel right in your hands, and earn its
            place in your home.
          </p>
        </div>
      </section>

      <section className="grid gap-8 py-14 md:grid-cols-3 md:gap-10 md:py-16">
        {abouts.map((about, i) => (
          <article className="border-t border-stone-300 pt-5" key={i}>
            <span className="text-xs text-stone-500">0{i}</span>
            <h3 className="my-3 font-serif text-xl leading-snug text-ink">
              {about.title}
            </h3>
            <p className="my-0 text-sm leading-7 text-stone-600">
              {about.description}
            </p>
          </article>
        ))}
      </section>

      <div className="border-t border-stone-200 py-12 text-center">
        <Link
          className="inline-flex items-center justify-center bg-ink px-6 py-4 text-xs text-white transition hover:bg-green-800"
          to="/shop"
        >
          Explore the collection <FiArrowUpRight />
        </Link>
      </div>
    </div>
  );
}

// end of session 2
