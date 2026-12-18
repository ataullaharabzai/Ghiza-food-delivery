import { ChevronRight } from "lucide-react";

function RestaurantCard({ name, avatar, ratting }) {
  return (
    <div className="flex flex-col min-w-0 min-h-32 items-stretch overflow-hidden rounded-2xl bg-(--surface) shadow-sm transition-shadow hover:shadow-md sm:min-h-36">
      <div className="relative min-h-32 w-full shrink-0 self-stretch bg-(--highlight) sm:min-h-36">
        <img
          className="absolute inset-0 size-full object-cover"
          src={avatar}
          alt={`${name} restaurant`}
        />

        {/* <button
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/95 text-xl text-(--text) shadow-sm transition-colors hover:text-(--color-danger)"
          type="button"
          aria-label={`Add ${name} to favorites`}
        >
          ♡
        </button> */}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-2 sm:p-4">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="min-w-0 text-sm font-semibold leading-snug text-(--text) sm:text-base">
            {name}
          </h3>
          <span
            className="rounded-full bg-(--color-success-bg) px-2 py-1 text-xs text-(--color-success) sm:px-3"
            aria-label="Verified restaurant"
          >
            Open
          </span>
        </div>

        {/* <p className="mt-1 line-clamp-2 text-xs text-(--metadata) sm:text-sm">
          {meal}
        </p> */}

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-(--metadata) sm:mt-3 sm:text-xs">
          <span>★ {ratting} · 1,204 ratings</span>
          {/* <div className="flex shrink-0 items-center gap-1 bg-white/95 px-2 py-1 text-xs font-semibold text-(--metadata)">
            <Timer size={14} /> {timing} min
          </div> */}
        <ChevronRight size={22} />
        </div>
      </div>
      <div className="flex justify-between pb-3 shrink-0 items-center px-4 text-(--metadata) sm:px-4">
          {/* <span className="text-[11px] sm:text-xs">AFN 60 delivery</span> */}
      </div>
    </div>
  );
}

export default RestaurantCard;
