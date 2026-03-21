export function TempleCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white border border-stone-100 p-5 shadow-sm animate-pulse">
      <div className="flex items-start justify-between gap-2">
        <div className="h-4 bg-stone-100 rounded-lg w-3/4" />
        <div className="h-4 bg-green-50 rounded-full w-16" />
      </div>
      <div className="mt-2 h-3 bg-amber-50 rounded w-1/2" />
      <div className="mt-3 flex items-center gap-1.5">
        <div className="h-3.5 w-3.5 bg-stone-100 rounded-full" />
        <div className="h-3 bg-stone-100 rounded w-1/3" />
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="h-2.5 bg-stone-100 rounded-lg w-full" />
        <div className="h-2.5 bg-stone-100 rounded-lg w-5/6" />
      </div>
    </div>
  );
}

export function TempleGridSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <TempleCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function PageHeaderSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-8 bg-stone-100 rounded-lg w-48" />
      <div className="h-4 bg-stone-50 rounded w-72" />
    </div>
  );
}
