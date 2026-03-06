export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 bg-black/95">
      <div className="mx-auto max-w-6xl px-6 py-6 sm:py-28">
        {/* <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {title}
        </h2> */}
        <div className="mt-2">{children}</div>
      </div>
    </section>
  );
}
