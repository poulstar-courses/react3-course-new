import { useRef, type SubmitEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Container from "../components/Container";
import Banner from "../components/Banner";

// session 4
export default function Contact() {
  const nameRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    alert("Form submitted!");
  }

  return (
    <Container>
      {/* session 5 */}
      <Banner
        content={{
          subTitle: "We'd love to hear from you",
          title: "Let's talk.",
          body: "Questions, kind words, or just want to say hello? Our door's open.",
        }}
      />
      {/* end of session 5 */}

      <div className="mx-auto grid max-w-5xl gap-10 mb-20 mt-6 md:grid-cols-3 md:gap-16">
        <div className="py-4 md:py-8">
          <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[.2em] text-stone-500">
            GET IN TOUCH
          </span>

          <h2
            className="my-4 font-serif text-3xl font-medium leading-tight text-ink md:text-4xl"
            onClick={() => {
              nameRef.current?.focus();
              nameRef.current!.value = "test";
            }}
          >
            A real person,
            <br />
            just a note away.
          </h2>

          <a
            className="text-sm text-green-800 underline underline-offset-4"
            href="https://www.poulstar.org"
            target="_blank"
          >
            poulstar.org <FiArrowUpRight className="inline" />
          </a>

          <p className="mt-8 border-t border-stone-200 pt-5 text-xs leading-6 text-stone-500">
            Monday – Friday
            <br />
            9am – 9pm
          </p>
        </div>

        <form
          className="flex flex-col gap-5 border border-stone-200 bg-stone-50 p-5 sm:p-7 md:p-8 md:col-span-2"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-xs text-stone-600">
              Your name
              <input
                className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
                ref={nameRef}
                name="name"
                required
                minLength={2}
                placeholder="Name"
              />
            </label>

            <label className="flex flex-col gap-2 text-xs text-stone-600">
              Email address
              <input
                className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-xs text-stone-600">
            Subject
            <input
              className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
              name="subject"
              required
              placeholder="What can we help with?"
            />
          </label>

          <label className="flex flex-col gap-2 text-xs text-stone-600">
            Your message
            <textarea
              className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
              name="message"
              required
              minLength={10}
              rows={5}
              placeholder="Tell us a little more…"
            />
          </label>

          <button className="inline-flex min-h-12 items-center justify-center bg-ink px-6 py-4 text-xs text-white transition hover:bg-green-800">
            Send your note <FiArrowUpRight />
          </button>
        </form>
      </div>
    </Container>
  );
}
// end of session 4
