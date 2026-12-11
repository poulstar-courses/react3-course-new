import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router";

// session 5
export default function Button({
  title,
  link,
}: {
  title: string;
  link: string;
}) {
  return (
    <Link
      className="inline-flex items-center justify-center bg-ink px-6 py-4 text-xs text-white transition hover:bg-green-800"
      to={link}
    >
      {title} <FiArrowUpRight />
    </Link>
  );
}
// end of session 5
