export const API_URL = "/data";

export const getOrders = async () => {
  const response = await fetch(`${API_URL}/orders.json`);

  if (!response.ok) {
    throw new Error(`Could not load orders`);
  }

  return response.json();
};

export const getPopularFoods = async () => {
  const response = await fetch(`${API_URL}/popularFoods.json`);

  if (!response.ok) {
    throw new Error("Popular foods did not loaded");
  }

  return response.json();
};

export const getFilterFoods = async () => {
  const response = await fetch(`${API_URL}/filterFood.json`);

  if (!response.ok) {
    throw new Error("Filter foods did not loaded");
  }

  return response.json();
};

export const getRestaurants = async () => {
  const response = await fetch(`${API_URL}/restaurants.json`);

  if (!response.ok) {
    throw new Error("Restaurants did not loaded");
  }

  return response.json();
};

// ------------------------------------------------------------

