export function SubHeading({ title, icon: Icon }) {
  return (
    <h3 className="mb-10 flex items-center gap-3 text-2xl font-black uppercase tracking-tighter text-secondary sm:text-3xl">
      {Icon ? (
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
          <Icon className="h-5 w-5 text-secondary" aria-hidden="true" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="inline-block h-8 w-4 shrink-0 border-[3px] border-secondary bg-primary shadow-brutal-sm"
        />
      )}
      <span>{title}</span>
    </h3>
  );
}
