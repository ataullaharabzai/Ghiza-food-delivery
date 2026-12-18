import { createContext, useContext, useEffect, useState } from "react";

const favoriteContext = createContext();

function FavoritesProvider({ children }) {
  const [favoriteRestaurants, setFavoriteRestaurants] = useState(
    () => JSON.parse(localStorage.getItem("favoriteRestaurants") || "[]"),
  );
  const [favoriteFoods, setFavoriteFoods] = useState(
    () => JSON.parse(localStorage.getItem("favoriteFoods") || "[]"),
  );

  useEffect(() => {
    localStorage.setItem(
      "favoriteRestaurants",
      JSON.stringify(favoriteRestaurants),
    );
  }, [favoriteRestaurants]);

  useEffect(() => {
    localStorage.setItem("favoriteFoods", JSON.stringify(favoriteFoods));
  }, [favoriteFoods]);

  const addFavoriteRestaurant = (card) => {
    const alreadyExist = favoriteRestaurants.find((res) => res.id === card.id);
    if (alreadyExist) {
      alert("Restaurant already exist in favorites");
      return;
    }
    setFavoriteRestaurants((prev) => [...prev, card]);
  };

  const addFavoriteFood = (card) => {
    const alreadyExist = favoriteFoods.find((food) => food.id === card.id);
    if (alreadyExist) {
      alert("Food already exist in favorites");
      return;
    }
    setFavoriteFoods((prev) => [...prev, card]);
  };

  const removeFavorite = (id, type) => {
    if (type === "food") {
      setFavoriteFoods((prev) => prev.filter((food) => food.id !== id));
    }

    if (type === "restaurant") {
      setFavoriteRestaurants((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <favoriteContext.Provider
      value={{
        favoriteRestaurants,
        favoriteFoods,
        addFavoriteRestaurant,
        addFavoriteFood,
        removeFavorite,
      }}
    >
      {children}
    </favoriteContext.Provider>
  );
}

export const useFavorites = () => {
  return useContext(favoriteContext);
};

export default FavoritesProvider;
