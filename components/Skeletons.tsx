const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded bg-tm-line ${className}`} />
);

export function HeroSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading" className="tm-container grid gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr]">
      <div className="space-y-5">
        <p className="tm-prompt">~ whoami</p>
        <Bar className="h-16 w-4/5" />
        <Bar className="h-16 w-3/5" />
        <Bar className="h-4 w-full max-w-xl" />
        <Bar className="h-4 w-2/3 max-w-md" />
        <div className="flex gap-3 pt-3">
          <Bar className="h-12 w-40" />
          <Bar className="h-12 w-40" />
        </div>
      </div>
      <div className="tm-card h-72 animate-pulse" />
    </section>
  );
}

export function SectionSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading" className="tm-container py-12">
      <Bar className="mb-8 h-9 w-48" />
      <div className="grid gap-6 md:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="tm-card space-y-4 p-7">
            <Bar className="h-48 w-full" />
            <Bar className="h-6 w-1/2" />
            <Bar className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </section>
  );
}
