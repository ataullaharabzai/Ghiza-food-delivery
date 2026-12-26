import { useEffect, useState } from "react";
import "../App.css";
import SwitchButton from "../components/SwitchButton";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";

const portionOptions = [
  { name: "Normal", price: 0 },
  { name: "Large", price: 60 },
  { name: "Family", price: 120 },
];

const extraOptions = [
  { name: "Naan", price: 10 },
  { name: "Small Cola", price: 25 },
  { name: "Large Cola", price: 60 },
  { name: "Salad", price: 35 },
  { name: "Chutney", price: 15 },
  { name: "Doogh", price: 25 },
];

const initialFormData = {
  name: "",
  basePrice: "",
  description: "",
  portions: [],
  extraItems: [],
};

function Menu() {
  const [add, setAdd] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [foods, setFoods] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState(initialFormData);

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }

  // GET all foods
  async function getFoodDetails() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/food/foods`,
        { withCredentials: true },
      );

      console.log("Foods:", response.data);

      const result = response.data.data;

      // Support an array or an object containing foods
      const foodList = Array.isArray(result) ? result : result?.foods || [];

      setFoods(foodList);
    } catch (error) {
      console.error(
        "Failed to fetch foods:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getFoodDetails();
  }, []);

  // Handle normal input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle portion and extra item checkboxes
  function handleOptionChange(type, option, checked) {
    setFormData((prev) => {
      const currentItems = prev[type];

      return {
        ...prev,
        [type]: checked
          ? [...currentItems, option]
          : currentItems.filter((item) => item.name !== option.name),
      };
    });
  }

  // Add new food
  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("basePrice", formData.basePrice);
      data.append("description", formData.description);
      data.append("portions", JSON.stringify(formData.portions));
      data.append("extraItems", JSON.stringify(formData.extraItems));

      if (image) {
        data.append("avatar", image);
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/food/foods`,
        data,
        { withCredentials: true },
      );

      setImage(null);
      setImagePreview("");
    } catch (error) {
      console.error(
        "Food creation failed:",
        error.response?.data || error.message,
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleToggle(id, isChecked) {
    setFoods((prev) =>
      prev.map((food) =>
        food._id === id ? { ...food, isAvailable: isChecked } : food,
      ),
    );
  }

  function isAvailable(food) {
    return food.isAvailable !== false;
  }

  if (loading) {
    return <p className="p-5">Loading menu...</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-sm md:text-lg">
          Changes will be displayed to customers.
        </p>

        <button
          type="button"
          className="hidden md:block p-2 bg-(--warn) text-(--white) rounded-4xl font-semibold cursor-pointer"
          onClick={() => setAdd(true)}
        >
          + Add item
        </button>

        <button
          type="button"
          className="block md:hidden py-1 px-2 bg-(--warn) text-(--white) rounded-full text-sm cursor-pointer"
          onClick={() => setAdd(true)}
        >
          + Add
        </button>
      </div>

      <div className="hidden sm:block">
        <table className="w-full text-left border-collapse bg-(--white) my-5 overflow-hidden rounded-2xl">
          <thead className="bg-(--bg)">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3.5">Food</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5">Portions / Extras</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">In Stock</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--bg)">
            {foods.map((food) => (
              <tr key={food._id} className="transition-colors hover:bg-(--bg)">
                <td className="px-5 py-4">
                  <img
                    src={food.avatar}
                    alt={food.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                </td>
                <td className="px-5 py-4">
                  <p className="text-sm font-semibold text-slate-800">
                    {food.name}
                  </p>
                  <p className="text-xs text-(--muted)">{food.description}</p>
                </td>

                <td className="px-5 py-4 text-sm font-medium">
                  AFG {food.basePrice}
                </td>

                <td className="px-5 py-4 text-xs text-(--muted)">
                  <p>
                    <strong>Portions:</strong>{" "}
                    {food.portions?.map((p) => p.name).join(", ") || "None"}
                  </p>
                  <p className="mt-1">
                    <strong>Extras:</strong>{" "}
                    {food.extraItems?.map((item) => item.name).join(", ") ||
                      "None"}
                  </p>
                </td>

                <td
                  className={`px-5 py-4 text-sm font-medium ${
                    isAvailable(food) ? "text-(--ok)" : "text-(--danger)"
                  }`}
                >
                  {isAvailable(food) ? "Available" : "Unavailable"}
                </td>

                <td className="px-5 py-4">
                  <SwitchButton
                    checked={isAvailable(food)}
                    onChange={(checked) => handleToggle(food._id, checked)}
                  />
                </td>
              </tr>
            ))}

            {foods.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-8 text-(--muted)">
                  No food items found. Add your first food item.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="block sm:hidden">
        <div className="space-y-3 my-5">
          {foods.map((food) => (
            <div
              key={food._id}
              className="bg-(--white) rounded-xl p-4 shadow-sm"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h2 className="font-semibold">{food.name}</h2>
                  <p className="text-xs text-(--muted) mt-1">
                    {food.description}
                  </p>
                  <p className="font-bold mt-2">AFG {food.basePrice}</p>
                </div>

                <SwitchButton
                  checked={isAvailable(food)}
                  onChange={(checked) => handleToggle(food._id, checked)}
                />
              </div>

              <p className="text-xs text-(--muted) mt-3">
                Portions:{" "}
                {food.portions?.map((p) => p.name).join(", ") || "None"}
              </p>

              <p className="text-xs text-(--muted) mt-1">
                Extras:{" "}
                {food.extraItems?.map((item) => item.name).join(", ") || "None"}
              </p>

              <p
                className={`text-xs mt-2 ${
                  isAvailable(food) ? "text-(--ok)" : "text-(--danger)"
                }`}
              >
                {isAvailable(food) ? "Available" : "Unavailable"}
              </p>
            </div>
          ))}

          {foods.length === 0 && (
            <p className="text-center p-5 text-(--muted)">
              No food items found.
            </p>
          )}
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 items-start justify-center overflow-y-auto bg-gray-500/50 p-4 ${
          add ? "flex" : "hidden"
        }`}
      >
        <form
          onSubmit={handleSubmit}
          className="my-auto w-full max-w-md rounded-xl bg-white p-5 shadow-xl sm:mt-10 sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Add New Food</h2>

            <button
              type="button"
              onClick={() => setAdd(false)}
              className="rounded-full bg-(--danger-bg) p-1 text-xl text-(--danger)"
            >
              <RxCross2 />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center">
              <label className="cursor-pointer block">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Food preview"
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                ) : (
                  <div className="py-6 text-(--muted)">
                    <p className="text-3xl mb-2">+</p>
                    <p className="text-sm">Upload food image</p>
                    <p className="text-xs">PNG, JPG or WEBP</p>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <input
              type="text"
              name="name"
              placeholder="FOOD NAME"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-(--brand)"
            />

            <input
              type="number"
              name="basePrice"
              placeholder="BASE PRICE (AFG)"
              required
              min="0"
              value={formData.basePrice}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-(--brand)"
            />

            <textarea
              name="description"
              rows={3}
              placeholder="FOOD DESCRIPTION"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-(--brand)"
            />

            {/* PORTIONS */}
            <div className="border rounded-lg p-3">
              <h3 className="font-semibold text-sm mb-3">Select Portions</h3>

              {portionOptions.map((portion) => (
                <label
                  key={portion.name}
                  className="flex justify-between items-center py-2 text-sm cursor-pointer"
                >
                  <span>
                    {portion.name}
                    <span className="text-(--muted) ml-2">
                      (+AFG {portion.price})
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={formData.portions.some(
                      (item) => item.name === portion.name,
                    )}
                    onChange={(e) =>
                      handleOptionChange("portions", portion, e.target.checked)
                    }
                  />
                </label>
              ))}
            </div>

            <div className="border rounded-lg p-3">
              <h3 className="font-semibold text-sm mb-3">Extra Items</h3>

              {extraOptions.map((extra) => (
                <label
                  key={extra.name}
                  className="flex justify-between items-center py-2 text-sm cursor-pointer"
                >
                  <span>
                    {extra.name}
                    <span className="text-(--muted) ml-2">
                      (+AFG {extra.price})
                    </span>
                  </span>

                  <input
                    type="checkbox"
                    checked={formData.extraItems.some(
                      (item) => item.name === extra.name,
                    )}
                    onChange={(e) =>
                      handleOptionChange("extraItems", extra, e.target.checked)
                    }
                  />
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 w-full rounded-lg bg-(--brand) py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Adding Food..." : "Add Food"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Menu;
