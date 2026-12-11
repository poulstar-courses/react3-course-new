import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import Container from "../components/Container";
import { FiArrowUpRight } from "react-icons/fi";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError(
        "Enter a valid email and a password of at least four characters.",
      );
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email }));

    navigate("/", { replace: true });
  }

  return (
    <Container>
      <div className="mx-auto my-14 max-w-md border border-stone-200 bg-stone-50 p-8 text-center max-sm:p-6">
        <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone-500">
          WELCOME BACK
        </span>

        <h1 className="my-4 font-serif text-4xl leading-tight tracking-tight text-ink md:text-5xl">
          Good to see you.
        </h1>

        <p className="my-3 text-sm leading-7 text-stone-600">
          This is a demo sign in. No account is created.
        </p>

        <form className="mt-8 flex flex-col gap-5 text-left" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-xs text-stone-600">
            Email address
            <input
              className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>

          <label className="flex flex-col gap-2 text-xs text-stone-600">
            Password
            <input
              className="w-full border border-stone-300 bg-transparent px-3 py-3 text-sm outline-none focus:border-forest"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={4}
              placeholder="At least 4 characters"
            />
          </label>

          {error && <p className="text-sm text-red-700">{error}</p>}

          <button className="mt-5 inline-flex w-full items-center justify-center bg-ink px-6 py-4 text-sm text-white">
            Sign in <FiArrowUpRight />
          </button>
        </form>

        <Link
          className="block mt-4 text-sm text-stone-600 underline"
          to="/shop"
        >
          Continue browsing
        </Link>
      </div>
    </Container>
  );
}
