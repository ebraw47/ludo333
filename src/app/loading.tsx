export default function Loading() {
  // Skeleton matches hero height so swapping into real content doesn't inflate CLS.
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-16" aria-hidden="true">
      <div className="md:flex md:items-start md:justify-between md:space-x-12">
        <div className="md:w-1/2 space-y-6">
          <div className="h-12 w-48 rounded-lg bg-white/10" />
          <div className="h-16 w-full max-w-xl rounded-lg bg-white/10" />
          <div className="h-28 w-full rounded-lg bg-white/5" />
          <div className="mx-auto h-14 w-56 rounded-full bg-white/10" />
          <div className="flex justify-center gap-4">
            <div className="h-[120px] w-[120px] rounded-2xl bg-[#242B68]" />
            <div className="h-[120px] w-[120px] rounded-2xl bg-[#242B68]" />
            <div className="h-[120px] w-[120px] rounded-2xl bg-[#242B68]" />
          </div>
        </div>
        <div className="mt-8 flex justify-center md:mt-0 md:w-1/2 md:justify-end">
          <div className="h-[280px] w-[280px] rounded-2xl bg-white/10 md:h-[360px] md:w-[360px]" />
        </div>
      </div>
    </div>
  );
}
