import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";
import Banner from "../components/Banner";
import Container from "../components/Container";

// session 6
interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: { likes: number };
  views: number;
}

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getPost() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://dummyjson.com/posts");
        if (!res.ok)
          throw new Error("We couldn't load this content. Please try again.");
        const { posts } = await res.json();
        setPosts(posts);
        console.log(posts);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }
    getPost();
  }, []);

  return (
    <Container>
      <Banner
        content={{
          subTitle: "The poulstar Blog",
          title: "Notes for a slower life.",
          body: "Ideas, stories, and small discoveries for everyday living.",
        }}
      />
      {loading && <p className="text-center text-xl">Loading...</p>}
      {error && <p className="text-center">{error}</p>}
      {posts && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 pb-16 ">
          {posts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id}>
              <h3 className="my-3 font-serif text-xl leading-snug text-ink">
                {post.title}
              </h3>
              <p className="my-3 text-sm leading-7 text-stone-600 line-clamp-3">
                {post.body}
              </p>
              <span className="text-sm text-green-800 hover:underline">
                Read the story <FiArrowUpRight className="inline" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}
// end of session 6
