import { useState } from "react";
import FavoriteCard from "../components/FavoriteCard";
import RestaurantCard from "../components/RestaurantCard";
import { useFavorites } from "../contexts/FavoritesProvider";
import BackButton from "../components/BackButton";

function Favorite() {
  const [activeTab, setActiveTab] = useState("food");

  const { favoriteFoods, favoriteRestaurants } = useFavorites();

  return (
    <main className="min-h-screen bg-(--bg) px-4 py-8 text-(--text) sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-7 border-b border-(--border) pb-5 sm:mb-9 sm:pb-6">
          <div className="flex items-center gap-3 mb-3">
            <BackButton fallback="/home" />
            <h1 className="text-2xl font-bold">Favorites</h1>
          </div>
          <p className="text-sm text-(--metadata)">
            Your favorite foods and restaurants are all here.
          </p>
        </header>

        <div
          className="mb-5 flex w-full rounded-xl border border-(--border) bg-(--surface) p-1"
          role="tablist"
          aria-label="Favorite categories"
        >
          <button
            id="favorite-food-tab"
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold ${
              activeTab === "food"
                ? "bg-(--primary) text-white"
                : "text-(--metadata)"
            }`}
            type="button"
            role="tab"
            aria-selected={activeTab === "food"}
            aria-controls="favorite-content"
            onClick={() => setActiveTab("food")}
          >
            Food
          </button>
          <button
            id="favorite-restaurants-tab"
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold ${
              activeTab === "restaurants"
                ? "bg-(--primary) text-white"
                : "text-(--metadata)"
            }`}
            type="button"
            role="tab"
            aria-selected={activeTab === "restaurants"}
            aria-controls="favorite-content"
            onClick={() => setActiveTab("restaurants")}
          >
            Restaurants
          </button>
        </div>

        {activeTab === "food" ? (
          <section
            id="favorite-content"
            aria-label="Favorite dishes"
            role="tabpanel"
            aria-labelledby="favorite-food-tab"
            className="grid grid-cols-1 gap-4 lg:grid-cols-2"
          >
            {favoriteFoods.map((food) => (
              <FavoriteCard key={food.id} {...food} id={food.id} />
            ))}
          </section>
        ) : (
          <section
            id="favorite-content"
            aria-label="Favorite restaurants"
            role="tabpanel"
            aria-labelledby="favorite-restaurants-tab"
            className="grid grid-cols-1 gap-4"
          >
            {favoriteRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} {...restaurant} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default Favorite;
