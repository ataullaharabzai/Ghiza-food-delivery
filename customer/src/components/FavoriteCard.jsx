import { Heart, Star } from "lucide-react";
import { useFavorites } from "../contexts/FavoritesProvider";

function FavoriteCard({
  name,
  image,
  description,
  price,
  rating,
  restaurant,
  id,
}) {
  const { removeFavorite } = useFavorites();

  return (
    <article className="flex min-w-0 overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-sm">
      <div className="h-36 w-32 shrink-0 bg-(--highlight) sm:h-40 sm:w-40">
        <img className="size-full object-cover" src={image} alt={name} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
        <div className="flex min-w-0 items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-(--text) sm:text-lg">
              {name}
            </h2>
            <p className="mt-1 truncate text-sm text-(--metadata)">
              {restaurant}
            </p>
          </div>
          <button
            onClick={() => removeFavorite(id, 'food')}
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--highlight) text-(--primary)"
            aria-hidden="true"
          >
            <Heart size={18} fill="currentColor" />
          </button>
        </div>

        <p className="line-clamp-2 text-xs leading-5 text-(--metadata) sm:text-sm">
          {description}
        </p>

        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-sm text-(--metadata)">
            <Star size={15} className="text-(--primary)" fill="currentColor" />
            {rating}
          </span>
          <span className="shrink-0 text-sm font-bold text-(--primary-hover)">
            AFN {price}
          </span>
        </div>
      </div>
    </article>
  );
}

export default FavoriteCard;
