import { useEffect, useState } from "react";
import {
  Heart,
  Star,
  Clock,
  Flame,
  Utensils,
  Minus,
  Plus,
  CirclePlusIcon,
  ShoppingCartPlus,
  Loader2,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { useCard } from "../contexts/CheckCardContext";
import { useFavorites } from "../contexts/FavoritesProvider";
import Toast from "../components/Toast";
import BackButton from "../components/BackButton";
import { nanoid } from "nanoid";
import axios from "axios";

const spice_level = ["Mild", "Medium", "Hot", "Extra Hot"];

// const portions = [
//   { label: "Normal", extra: 0 },
//   { label: "Large", extra: 60 },
//   { label: "Family", extra: 120 },
// ];

// const extraItems = [
//   { item: "Extra Naan", price: 10, quantity: 0 },
//   { item: "Small Cola", price: 25, quantity: 0 },
//   { item: "Large Cola", price: 60, quantity: 0 },
//   { item: "Salad Side", price: 35, quantity: 0 },
//   { item: "Green Chutney", price: 15, quantity: 0 },
//   { item: "Doogh", price: 25, quantity: 0 },
// ];

const SingleFood = () => {
  const [spice, setSpice] = useState("Mild");
  const [portions, setPortions] = useState([]);
  const [selectedPortion, setSelectedPortion] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [extras, setExtras] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [food, setFood] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const { addCard } = useCard();
  const { addFavoriteFood } = useFavorites();
  const { id } = useParams();

  useEffect(() => {
    async function getSingleFood() {
      try {
        setIsLoading(true);

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/food/foods/${id}`,
          { withCredentials: true },
        );

        console.log("Single food:", response.data);

        const fetchedFood = response.data.data;

        setFood(fetchedFood);
        setPortions(fetchedFood.portions || []);
        setSelectedPortion(fetchedFood.portions?.[0] || null);
        setExtras(fetchedFood.extraItems || []);
        setSelectedExtras([]);
      } catch (error) {
        console.error(
          "Failed to fetch food:",
          error.response?.data?.message || error.message,
        );
        setLoadError(error.response?.data?.message || "Failed to load food");
      } finally {
        setIsLoading(false);
      }
    }

    getSingleFood();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 size={40} className="animate-spin text-(--metadata)" />
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="p-6" role="alert">
        Could not load Food. Please try again.
      </p>
    );
  }

  if (!food) {
    return <p className="p-6">The food you're looking for was not found.</p>;
  }

  const normalPrice = food.basePrice;

  const extrasTotal = selectedExtras.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const portionPrice = selectedPortion?.price || 0;

  const total = (normalPrice + portionPrice + extrasTotal) * quantity;
  const unitPrice = normalPrice + portionPrice + extrasTotal;

  const increaseExtra = (item) => {
    setSelectedExtras((current) => {
      const selectedExtra = current.find((extra) => extra.name === item.name);

      if (!selectedExtra) {
        return [...current, { ...item, quantity: 1 }];
      }

      return current.map((extra) =>
        extra.name === item.name
          ? { ...extra, quantity: extra.quantity + 1 }
          : extra,
      );
    });
  };

  const decreaseExtra = (item) => {
    setSelectedExtras((current) =>
      current
        .map((extra) =>
          extra.name === item.name
            ? { ...extra, quantity: extra.quantity - 1 }
            : extra,
        )
        .filter((extra) => extra.quantity > 0),
    );
  };

  const handleCard = () => {
    addCard({
      foodId: food._id,
      name: food.name,
      image: food.avatar,
      description: food.description,
      restaurant: food.restaurant._id,
      price: unitPrice,
      unitPrice,
      basePrice: normalPrice,
      portion: selectedPortion?.name,
      spice,
      extras: selectedExtras,
      quantity,
    });
    setShowToast(true);
    // navigate("/cart");
  };

  const handleFavorite = () => {
    addFavoriteFood({
      id: food.id,
      name: food.name,
      image: food.image,
      price: food.price,
      restaurant: food.restaurant,
      rating: food.rating,
      description: food.description,
    });

    setIsFavorite((prev) => !prev);
  };

  return (
    <main className="min-h-screen w-full bg-(--surface) pb-20 md:pb-0">
      <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
        <div className="relative h-[30vh] min-h-64 w-full md:h-[46vh] lg:sticky lg:top-0 lg:h-screen">
          <img
            src={food.image}
            alt="Kebab with Rice"
            className="h-full w-full object-cover"
          />

          <BackButton
            fallback="/home"
            className="absolute left-4 top-4 z-50 bg-(--glassEffect) text-(--surface) backdrop-blur-md"
          />

          <button
            onClick={handleFavorite}
            type="button"
            aria-label={isFavorite ? "Remove from favorite" : "Add to favorite"}
            className="absolute z-50 right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-(--glassEffect) text-(--surface) backdrop-blur-md"
          >
            <Heart
              size={20}
              className={isFavorite ? "fill-red-500 text-red-500" : ""}
            />
          </button>
          <div className="bg-black w-full h-full absolute top-0 z-40 opacity-40"></div>
        </div>

        <div className="flex w-full flex-col justify-center p-5 sm:p-8 lg:px-12 lg:py-10 xl:px-16">
          <h1 className="text-2xl font-bold text-(--text)">{food.name}</h1>

          <p className="mt-2 text-base text-(--metadata)">{food.description}</p>

          <p className="mt-2 text-base text-(--metadata)">
            {food.restaurant?.name || "Restaurant not available"}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-(--metadata)">
            <div className="flex items-center gap-2">
              <Star size={15} className="fill-current text-(--text)" />
              <span>{food.rating.toFixed(1)}</span>
              <span>({food.totalReviews ?? 0} reviews)</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock size={15} className="text-(--text)" />
              <span>30-40 min</span>
            </div>
          </div>

          <p className="mt-4 font-bold text-(--primary)">
            <span className="text-md">AFN</span>{" "}
            <span className="text-2xl">{normalPrice}</span>
          </p>

          <hr className="my-5 border-(--border)/50" />

          <div className="flex items-center gap-2 text-(--text)">
            <Flame size={20} />
            <h2 className="font-semibold">Spice Level</h2>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {spice_level.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSpice(level)}
                aria-pressed={spice === level}
                className={`rounded-full border px-2 py-2.5 text-md ${
                  spice === level
                    ? "border-(--primary) bg-(--highlight) text-(--primary)"
                    : "border-(--border) bg-(--surface) text-(--text)"
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 text-(--text)">
            <Utensils size={20} />
            <h2 className="font-semibold">Portion Size</h2>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {portions.map((item) => (
              <button
                key={item._id}
                type="button"
                onClick={() => setSelectedPortion(item)}
                aria-pressed={selectedPortion?._id === item._id}
                className={`rounded-full border px-2 py-2.5 text-md ${
                  selectedPortion?._id === item._id
                    ? "border-(--primary) bg-(--highlight) text-(--primary)"
                    : "border-(--border) bg-(--surface) text-(--text)"
                }`}
              >
                {item.name}

                {item.price > 0 && (
                  <span className="ml-1 text-xs text-(--metadata)">
                    (+AFN {item.price})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 text-(--text)">
            <CirclePlusIcon size={20} />
            <h2 className="font-semibold">Add extras</h2>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {extras.map((item) => {
              const selectedExtra = selectedExtras.find(
                (extra) => extra.name === item.name,
              );
              const extraQuantity = selectedExtra?.quantity || 0;

              return (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-(--border) px-3 py-2"
                >
                  <div>
                    <p className="text-sm text-(--text)">{item.name}</p>
                    <p className="text-xs text-(--metadata)">
                      AFN {item.price} each
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      onClick={() => decreaseExtra(item)}
                      disabled={extraQuantity === 0}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-(--border) disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <span
                      className="w-5 text-center text-sm"
                      aria-live="polite"
                    >
                      {extraQuantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => increaseExtra(item)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-(--border)"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="flex items-center border border-(--border) rounded-2xl">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-(--border) bg-(--surface) text-(--text)"
              >
                <Minus size={20} />
              </button>

              <span className="w-10 text-center text-lg font-semibold text-(--text)">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((current) => current + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-(--border) bg-(--surface) text-(--text)"
              >
                <Plus size={20} />
              </button>
            </div>

            <p className="text-md text-(--metadata)">
              Total:{" "}
              <span className="text-lg font-bold text-(--primary)">
                AFN {total}
              </span>
            </p>
          </div>

          <button
            onClick={handleCard}
            type="button"
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-(--primary) py-3 text-lg font-semibold text-(--surface) hover:bg-(--primary-hover) active:scale-99"
          >
            Add to Cart
            <ShoppingCartPlus size={25} />
          </button>
        </div>
      </div>
      {showToast && (
        <Toast
          message={`Added to cart! Enjoy 😋`}
          onClose={() => setShowToast(false)}
        />
      )}
    </main>
  );
};

export default SingleFood;
