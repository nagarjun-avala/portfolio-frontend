const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-lg bg-panel ${className}`} />
);

export function HeroSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading" className="ui-container grid gap-14 pb-22 pt-16 lg:grid-cols-[1.16fr_1fr]">
      <div className="space-y-5">
        <Bar className="h-5 w-48" />
        <Bar className="h-16 w-4/5" />
        <Bar className="h-16 w-full" />
        <Bar className="h-16 w-3/5" />
        <Bar className="h-5 w-full max-w-lg" />
        <div className="flex gap-3 pt-3">
          <Bar className="h-13 w-44" />
          <Bar className="h-13 w-44" />
        </div>
      </div>
      <Bar className="h-96" />
    </section>
  );
}
