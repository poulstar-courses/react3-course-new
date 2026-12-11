import { FiArrowLeft, FiArrowUpRight, FiEye, FiHeart } from "react-icons/fi";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import Container from "../components/Container";
import Loading from "../components/Loading";
import useFetch from "../hooks/useFetch";
import type { Post } from "../types";

export default function BlogPage() {
  const { id } = useParams();

  const {
    data: post,
    loading,
    error,
  } = useFetch<Post>(`https://dummyjson.com/posts/${id}`);

  if (loading) return <Loading />;

  if (error || !post)
    return (
      <Container className="text-center mt-20 space-y-6">
        <p className="text-sm">{error || "This story is not available."}</p>
        <Button link="/blog" title="Back to the blog" />
      </Container>
    );

  return (
    <Container>
      <article className="mx-auto max-w-3xl pb-24">
        <Link
          className="my-8 inline-flex items-center gap-2 text-xs text-stone-500 transition hover:text-ink"
          to="/blog"
        >
          <FiArrowLeft /> Back to the blog
        </Link>

        <div className="flex items-center justify-between mx-auto max-w-2xl py-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            {post.tags?.join(" · ")}
          </span>

          <div className="flex gap-8 text-sm font-serif">
            <span className="flex flex-col justify-center items-center">
              <FiHeart />
              {post.reactions.likes}
            </span>

            <span className="flex flex-col justify-center items-center">
              <FiEye />
              {post.views}
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-2xl space-y-6 px-1 font-serif text-[17px] leading-[1.9] text-stone-600 sm:text-lg">
          <h1 className="my-0 border-l-2 border-lime-700 pl-5 text-xl leading-relaxed text-forest sm:text-3xl">
            {post.title}
          </h1>
          
          <p>{post.body}</p>

          <Link
            className="inline-block border-b border-stone-400 pb-1 font-sans text-xs text-green-800 hover:border-ink hover:text-ink"
            to="/shop"
          >
            Explore the collection <FiArrowUpRight className="inline" />
          </Link>
        </div>
      </article>
    </Container>
  );
}
