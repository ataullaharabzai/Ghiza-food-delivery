import { ArrowRight } from "lucide-react";

function FoodCard({ name, image, description, price, rating, restaurant }) {
  return (
    <article className="flex aspect-square w-50 min-w-0 shrink-0 flex-col overflow-hidden rounded-2xl bg-(--surface) shadow-sm transition-shadow hover:shadow-md sm:w-48">
      {/* Food Image */}
      <div className="h-2/5 w-full shrink-0 overflow-hidden bg-(--highlight)">
        <img className="size-full object-cover" src={image} alt={name} />
      </div>

      {/* Food Details */}
      <div className="flex min-h-0 flex-1 items-center gap-2 p-2">
        <div className="min-w-0 flex-1 overflow-hidden">
          <h3 className="truncate text-sm font-semibold text-(--text) sm:text-base">
            {name}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs text-(--metadata)">
            {description}
          </p>

          <p className="mt-1 truncate text-[10px] text-(--metadata) sm:text-xs">
            {restaurant?.name || "Restaurant not available"} · ★ {rating}
          </p>

          <p className="mt-1 truncate text-sm font-bold text-(--primary-hover)">
            AFN {price}
          </p>
        </div>

        <button
          className="flex size-8 shrink-0 items-center justify-center self-end rounded-full bg-(--primary) text-(--bg) transition-colors hover:text-white sm:size-9"
          type="button"
          aria-label={`Add ${name} to order`}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default FoodCard;
