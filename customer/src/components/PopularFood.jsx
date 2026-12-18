import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

function PopularFood({
  to,
  name = "Special Rosh",
  description = "Flat minced-beef Rosh, green chili, tomato, served with naan",
  price = 280,
  image = "https://media.istockphoto.com/id/1495547484/photo/roash-or-dum-pukht-served-in-dish-isolated-on-background-top-view-of-indian-spices-and.webp?a=1&b=1&s=612x612&w=0&k=20&c=pGs9f3bChVQ0gypSQqUbLFWoW59DBj5Q-2MnqotSlWw=",
}) {
  return (
    <Link
      to={to}
      className="block w-full min-w-0 overflow-hidden rounded-2xl border border-(--border) bg-(--surface) shadow-sm transition-shadow hover:shadow-md"
    >
      <article className="flex w-full min-w-0">
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-(--text)">{name}</h3>
              <span className="rounded-full bg-(--highlight) px-2 py-1 text-[10px] font-bold tracking-wide text-(--primary-hover)">
                POPULAR
              </span>
            </div>
            <p className="mt-2 text-sm leading-5 text-(--metadata)">
              {description}
            </p>
          </div>
          <span className="font-bold text-(--primary-hover)">AFN {price}</span>
        </div>
        <div className="relative w-32 shrink-0 self-stretch bg-(--highlight)">
          <img
            loading="lazy"
            decoding="async"
            src={image}
            alt={name}
            className="size-full object-cover"
          />
          <span className="absolute bottom-1 right-1 flex size-10 items-center justify-center rounded-full bg-(--primary) text-(--surface) shadow-sm transition-colors hover:bg-(--primary-hover)">
            <Plus size={18} aria-hidden="true" />
          </span>
        </div>
      </article>
    </Link>
  );
}

export default PopularFood;
