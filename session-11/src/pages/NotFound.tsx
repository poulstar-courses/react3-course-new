import Button from "../components/Button";
import Container from "../components/Container";

// session 10
export default function NotFound() {
  return (
    <Container>
      <div className="py-24 text-center">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone-500">
          404 · A WRONG TURN
        </span>

        <h1 className="my-4 font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
          Well, this is
          <br />
          <em>unexpected.</em>
        </h1>

        <p className="my-3 text-sm leading-7 text-stone-600">
          The page you're looking for has not found.
        </p>

        <Button title="Find your way home" link="/" />
      </div>
    </Container>
  );
}
// end of session 10
