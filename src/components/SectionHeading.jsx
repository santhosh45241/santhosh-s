export function SectionHeading({ prefix, highlight }) {
  return (
    <h2 className="mb-14 text-center text-3xl font-black uppercase tracking-wider text-secondary sm:text-4xl">
      {prefix}{" "}
      <span className="inline-block border-[3px] border-secondary bg-secondary px-3 py-1 text-primary shadow-brutal-sm">
        {highlight}
      </span>
    </h2>
  );
}
