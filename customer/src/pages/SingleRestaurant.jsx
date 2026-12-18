import { useEffect, useState } from "react";
import {
  Bike,
  Clock3,
  Heart,
  Loader2,
  MapPin,
  Phone,
  Star,
  Store,
} from "lucide-react";
import { useParams } from "react-router-dom";
import PopularFood from "../components/PopularFood";
import { getFilterFoods, getPopularFoods, getRestaurants } from "../api";
import { useFavorites } from "../contexts/FavoritesProvider";
import BackButton from "../components/BackButton";

function SingleRestaurant() {
  const [service, setService] = useState("Delivery");
  const [restaurants, setRestaurants] = useState([]);
  const [menuFoods, setMenuFoods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

  const { addFavoriteRestaurant } = useFavorites();
  
  useEffect(() => {
    Promise.all([getRestaurants(), getPopularFoods(), getFilterFoods()])
      .then(([restaurantData, popularFoods, filterFoods]) => {
        setRestaurants(restaurantData);
        setMenuFoods([
          ...new Map(
            [...popularFoods, ...filterFoods].map((food) => [food.id, food]),
          ).values(),
        ]);
      })
      .catch(setLoadError)
      .finally(() => setIsLoading(false));
  }, []);
  
  const { id } = useParams();
  const restaurant = restaurants.find((res) => res.id === id);

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">
      <Loader2 size={40} className="animate-spin text-(--metadata)" />
    </div>;
  }

  if (loadError) {
    return (
      <p className="p-6" role="alert">
        Could not load restaurants. Please try again.
      </p>
    );
  }

  if (!restaurant) {
    return (
      <p className="p-6">The restaurant you're looking for was not found.</p>
    );
  }
  
  const handleFavoriteClick = () => {
    addFavoriteRestaurant({
      id: restaurant.id,
      avatar: restaurant.avatar,
      name: restaurant.name,
      meal: restaurant.meal,
      ratting: restaurant.ratting,
      minPrice: restaurant.minPrice,
      timing: restaurant.timing,
    });
  };


  return (
    <main className="min-h-screen bg-(--bg) pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative -mx-4 h-60 overflow-hidden bg-(--highlight) sm:-mx-6 sm:h-80 lg:mx-0 lg:mt-6 lg:rounded-2xl">
          <img
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
            src={restaurant.avatar}
          />
          <div className="absolute inset-0 bg-black opacity-35" />

          <BackButton
            fallback="/home"
            className="absolute left-4 top-4 z-10 bg-(--glassEffect) text-(--surface) shadow-sm backdrop-blur-md"
          />

          <button
            onClick={handleFavoriteClick}
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-(--glassEffect) text-(--surface) shadow-sm transition hover:bg-white"
            type="button"
            aria-label="Go back"
          >
            <Heart size={20} />
          </button>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-(--color-success-bg) px-3 py-2 text-sm font-semibold text-(--color-success)">
            <span className="size-2 rounded-full bg-(--color-success)" />
            Open now
          </div>
          <span className="absolute bottom-4 right-4 rounded-full bg-(--glassEffect) px-3 py-2 text-xs font-medium text-(--surface) backdrop-blur-sm">
            Afghan · Halal
          </span>
        </div>

        <section className="border-b border-(--border) py-5 sm:py-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h1 className="text-2xl font-bold text-(--text) sm:text-3xl">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-sm text-(--metadata)">
                {restaurant.meal}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <div className="flex items-center gap-1.5 text-(--text)">
                <Star size={15} className="fill-(--primary) text-(--primary)" />
                <span className="font-semibold">{restaurant.ratting}</span>
                <p className="text-(--metadata)">1,204 reviews</p>
              </div>
              <span className="flex items-center gap-1.5 text-(--metadata)">
                <Clock3 size={17} />{" "}
                {service === "Delivery" ? "15-25 min" : "10-15 min"}
              </span>
              <span className="text-(--metadata)">
                {service === "Delivery" ? "AFN 60 delivery" : "Free pickup"}
              </span>
            </div>
          </div>

          <div className="mt-5 flex w-full rounded-lg border border-(--border) bg-(--surface) p-1">
            {["Delivery", "Pickup"].map((option) => {
              const Icon = option === "Delivery" ? Bike : Store;
              return (
                <button
                  key={option}
                  className={`flex w-full min-h-10 justify-center items-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors ${
                    service === option
                      ? "bg-(--primary) text-(--surface)"
                      : "text-(--metadata) hover:bg-(--bg)"
                  }`}
                  type="button"
                  aria-pressed={service === option}
                  onClick={() => setService(option)}
                >
                  <Icon size={17} /> {option}
                </button>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 border-b border-(--border) py-5 sm:grid-cols-2 sm:py-6">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 shrink-0 text-(--primary-hover)"
              size={19}
            />
            <div>
              <h2 className="text-sm font-semibold text-(--text)">Address</h2>
              <p className="mt-1 text-sm text-(--metadata)">
                Shahr-e-Naw, Street 15, Kabul, Afghanistan
              </p>
              <a
                className="mt-1 inline-block text-sm font-semibold text-(--primary-hover)"
                // href="https://maps.google.com/?q=Shahr-e-Naw+Kabul+Afghanistan"
                target="_blank"
                rel="noreferrer"
              >
                View map
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone
              className="mt-0.5 shrink-0 text-(--primary-hover)"
              size={18}
            />
            <div>
              <h2 className="text-sm font-semibold text-(--text)">
                Contact & hours
              </h2>
              <a
                className="mt-1 block text-sm text-(--metadata)"
                href="tel:+93700123456"
              >
                +93 700 123 456
              </a>
              <p className="mt-1 text-sm text-(--metadata)">
                Open daily · 10:00 AM-11:00 PM
              </p>
            </div>
          </div>
        </section>

        <section className="py-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-(--primary-hover)">
                From the kitchen
              </p>
              <h2 className="mt-1 text-xl font-bold text-(--text)">
                Popular meals
              </h2>
            </div>
            <p className="text-sm text-(--metadata)">
              Freshly prepared to order
            </p>
          </div>
          <div className="grid w-full grid-cols-1 gap-3">
            {menuFoods.map((food) => (
              <PopularFood
                key={food.id}
                to={`/single-food/${food.id}`}
                {...food}
              />
            ))}
          </div>
        </section>

        <section id="reviews" className="border-t border-(--border) pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-(--text)">Guest reviews</h2>
              <p className="mt-1 text-sm text-(--metadata)">
                4.8 out of 5 · Based on 1,204 ratings
              </p>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-(--text)">
              <Star size={17} className="fill-(--primary) text-(--primary)" />
              4.8
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <article className="rounded-lg border border-(--border) bg-(--surface) p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-(--text)">
                  Farzana A.
                </h3>
                <span className="text-xs text-(--metadata)">2 days ago</span>
              </div>
              <p className="mt-2 text-sm leading-5 text-(--metadata)">
                The pulao was fragrant and generous. Arrived warm and right on
                time.
              </p>
            </article>
            <article className="rounded-lg border border-(--border) bg-(--surface) p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-(--text)">Omid R.</h3>
                <span className="text-xs text-(--metadata)">1 week ago</span>
              </div>
              <p className="mt-2 text-sm leading-5 text-(--metadata)">
                Great chapli kebab and friendly service. I will order again.
              </p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}

export default SingleRestaurant;
