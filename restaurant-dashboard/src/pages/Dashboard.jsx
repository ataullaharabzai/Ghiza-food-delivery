import { useEffect, useState } from "react";
import axios from "axios";
import StateCard from "../components/StateCard";

function Dashboard() {
  const [restaurant, setRestaurant] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getRestaurantDetails() {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/restaurant/restaurants`,
          { withCredentials: true },
        );

        const data = response.data.data;

        const restaurantData = Array.isArray(data) ? data[0] : data;

        setRestaurant(restaurantData || null);
        setOrders(restaurantData?.orders || []);
      } catch (error) {
        console.log("Dashboard error:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    }

    getRestaurantDetails();
  }, []);

  const todayOrders = orders.filter((order) => {
    const orderDate = new Date(order.createdAt);
    const today = new Date();

    return orderDate.toDateString() === today.toDateString();
  });

  if (loading) return <p>Loading dashboard...</p>;

  if (!restaurant) return <p>No restaurant found.</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        {restaurant.logo && (
          <img
            src={restaurant.logo}
            alt={restaurant.name}
            className="w-20 h-20 rounded-xl object-cover"
          />
        )}

        <div>
          <h1 className="text-3xl font-bold">{restaurant.name}</h1>
          <p className="text-gray-500">{restaurant.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StateCard title="Orders Today" amount={todayOrders.length} />
        <StateCard title="Total Orders" amount={orders.length} />
        <StateCard title="Registered Foods" amount="50" />
      </div>

      <div className="bg-white rounded-xl p-5 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">Restaurant Information</h2>

        <p>
          <strong>Restaurant:</strong> {restaurant.name}
        </p>
        <p>
          <strong>Email:</strong> {restaurant.email || "Not provided"}
        </p>
        <p>
          <strong>Phone:</strong> {restaurant.phone || "Not provided"}
        </p>
        <p>
          <strong>Address:</strong> {restaurant.address || "Not provided"}
        </p>
        <p>
          <strong>Description:</strong>{" "}
          {restaurant.description || "No description"}
        </p>

        <hr />

        <h2 className="text-xl font-semibold">Owner Information</h2>

        <p>
          <strong>Owner Name:</strong>{" "}
          {restaurant.owner?.name || "Not available"}
        </p>
        <p>
          <strong>Owner Email:</strong>{" "}
          {restaurant.owner?.email || "Not available"}
        </p>
        <p>
          <strong>Owner Phone:</strong>{" "}
          {restaurant.owner?.phone || "Not available"}
        </p>

        <hr />

        <h2 className="text-xl font-semibold">Restaurant Status</h2>

        <p>
          <strong>Status:</strong> {restaurant.status || "Not available"}
        </p>
        <p>
          <strong>Verified:</strong>{" "}
          {restaurant.isVerified ? "Verified" : "Not verified"}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
