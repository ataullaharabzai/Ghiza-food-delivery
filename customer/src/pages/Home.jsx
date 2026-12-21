import { useState, useEffect } from "react";
import { ChevronRight, Percent } from "lucide-react";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";
import { Link } from "react-router-dom";
import {getPopularFoods, getRestaurants, getFilterFoods} from '../api'
import {useAuth} from '../contexts/AuthContext'
import axios from "axios";

function Home() {
  const [activeUser, setActiveUser] = useState({} || null);
  const [popularFoods, setPopularFoods] = useState([])
  const [filterFoods, setFilterFoods] = useState([])
  const [restaurants, setRestaurants] = useState([])
  const {currentUser} = useAuth()

  useEffect(() => {
  async function getFoods() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/food/foods`,
        { withCredentials: true }
      );

      console.log("Foods response:", response.data);

      setPopularFoods(response.data.data || []);
    } catch (error) {
      console.error(
        "Failed to fetch foods:",
        error.response?.data || error.message
      );
    }
  }

  getFoods();
}, []);

  useEffect(() => {
    getRestaurants().then(setRestaurants || [])
  }, [])

  useEffect(() => {
    getFilterFoods().then(setFilterFoods || [])
  }, [])

  useEffect(() => {
    if(currentUser) {
      setActiveUser(currentUser)
    }
  }, [currentUser]);

  return (
    <section className="main-content min-w-0 bg-(--bg) px-4 sm:px-5 pb-20">
      <div className="py-4">
        <p className="text-xl text-(--text) font-bold">
          <span className="text-2xl">Salam, {activeUser?.name}</span>
        </p>
        <p className="text-(--metadata)">Good food makes a better day</p>
      </div>

      <div className="filter-foods flex w-full flex-nowrap items-start justify-start gap-4 overflow-x-auto py-2">
        {filterFoods?.map((food) => (
          <Link
            to={`/single-food/${food.id}`}
            className="flex w-20 shrink-0 flex-col items-center gap-1.5"
            key={food.id}
            type="button"
          >
            <span className="flex size-20 items-center justify-center overflow-hidden rounded-full bg-(--highlight)">
              <img
                className="size-full object-cover"
                src={food.image}
                alt={food.name}
              />
            </span>
            <span className="whitespace-nowrap text-center text-sm font-medium text-(--metadata)">
              {food.name}
            </span>
          </Link>
        ))}
      </div>

      <div className="py-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-(--text)">Popular dishes</h2>
          <button
            className="text-sm font-semibold text-(--primary-hover)"
            type="button"
          >
            See all
          </button>
        </div>
        <div className="flex min-w-0 items-stretch gap-3 overflow-x-auto pb-3">
          {popularFoods?.map((food) => (
            <Link
              key={food._id}
              to={`/single-food/${food._id}`}
              className="shrink-0"
            >
              <FoodCard {...food} />
            </Link>
          ))}
        </div>
      </div>

      <div className="flex mb-5 mt-2 w-full min-w-0 items-center gap-3 overflow-hidden rounded-2xl bg-(--primary) px-5 py-4 sm:gap-4 sm:p-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--surface) text-(--primary) sm:size-14">
          <Percent size={24} />
        </div>

        <div className="min-w-0 flex-1 text-(--surface)">
          <p className="truncate text-base font-semibold sm:text-xl">
            Special Offer
          </p>
          <p className="truncate text-xs sm:text-sm">
            Tasty meals, better price
          </p>
        </div>

        <div className="size-14 shrink-0 overflow-hidden rounded-full sm:size-20">
          <img
            className="size-full object-cover"
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=60"
            alt="Special food offer"
          />
        </div>

        <ChevronRight
          size={24}
          className="shrink-0 text-(--surface) sm:size-8"
        />
      </div>

      <div className="pb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-(--text)">
            Popular restaurants
          </h2>
          <button
            className="text-sm font-semibold text-(--primary-hover)"
            type="button"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {restaurants.map((res) => (
            <Link to={`/single-restaurant/${res.id}`} key={res.name}>
              <RestaurantCard {...res} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
