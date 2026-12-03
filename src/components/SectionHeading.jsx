export function SectionHeading({ prefix, highlight }) {
  return (
    <h2 className="mb-14 text-center text-3xl font-black uppercase tracking-wider text-heading sm:text-4xl">
      {prefix}{" "}
      <span className="inline-block border-2 border-primary bg-primary px-3 py-1 text-on-primary shadow-brutal-sm">
        {highlight}
      </span>
    </h2>
  );
}
