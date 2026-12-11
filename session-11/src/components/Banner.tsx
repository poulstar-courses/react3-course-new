// session 5
export default function Banner({
  content,
}: {
  content: { subTitle: string; title: string; body: string };
}) {
  return (
    <div className="mx-auto max-w-3xl py-20 text-center max-sm:py-14">
      <span className="mb-3 block text-xs font-semibold uppercase tracking-widest text-stone-500">
        {content.subTitle}
      </span>
      <h1 className="my-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl md:text-6xl">
        {content.title.split(".")[0]}
        <br />
        <em className="font-medium text-stone-500">
          {content.title.split(".")[1]}
        </em>
      </h1>
      <p className="mx-auto my-4 max-w-xl text-sm leading-7 text-stone-600 md:text-base">
        {content.body}
      </p>
    </div>
  );
}
// end of session 5
