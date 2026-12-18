import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import OrderCard from "../components/OrderCard";
import { getOrders } from "../api";

const filters = ["All", "Active", "Delivered", "Cancelled"];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { 
    getOrders()
      .then(setOrders)
      .catch((requestError) => {
        setError(requestError.message || "Could not load orders.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="bg-(--bg) min-h-screen pb-28 text-(--text)">
      <main className="mx-auto w-full max-w-5xl px-5 pt-3 sm:px-8 sm:pt-5">
        <header className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              My Orders
            </h1>

            <p className="text-md text-(--metadata) sm:text-md">
              {isLoading ? "Loading orders..." : `${orders.length} orders so far`}
            </p>
          </div>

          <button
            aria-label="Search orders"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-3xl border border-(--border) text-(--metadata) bg-(--surface) sm:h-13 sm:w-13"
          >
            <Search size={20} />
          </button>
        </header>

        <div className="mb-4 flex gap-3 overflow-x-auto pb-3">
          {filters.map((filter, index) => (
            <button
              key={filter}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold sm:px-6 sm:py-2.5 sm:text-xs ${
                index === 0
                  ? "border-(--primary) text-(--primary) bg-(--highlight)"
                  : "border-(--border) bg-(--surface)"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <section className="space-y-4 grid grid-cols-1 md:grid-cols-2 space-x-4 gap-3">
          {isLoading ? (
            <p className="text-(--metadata)">Loading orders...</p>
          ) : error ? (
            <p className="text-(--color-danger)" role="alert">{error}</p>
          ) : orders.length === 0 ? (
            <p className="text-(--metadata)">No orders found.</p>
          ) : (
            orders.map((order) => <OrderCard key={order.id} order={order} />)
          )}
        </section>
      </main>
    </div>
  );
}
