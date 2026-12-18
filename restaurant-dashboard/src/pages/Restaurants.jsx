
import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import "../App.css";

function Restaurants() {
  const [restaurants, setRestaurants] = useState([
    { _id: "rest-1", hotal: "Kowata Kabab House", address: "Share-e-Naw, Kabul", owner: "Rafiq Khan", orders: 84, status: "Live" },
    { _id: "rest-2", hotal: "Herat Kitchen", address: "Herat City", owner: "Maryam S.", orders: 36, status: "Pending" },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    hotal: "",
    address: "",
    owner: "",
    status: "Pending",
  });

  const statusStyles = {
    request: "bg-(--brand-soft) text-(--dark)",
    approve: "bg-(--brand) text-(--white)",
    Live: "bg-(--ok-bg) text-(--ok)",
    Suspended: "bg-(--danger-bg) text-(--danger)",
    Pending: "bg-(--new-bg) text-(--new-color)",
  };

  // Handle Input Changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Add Restaurant
  function handleAddRestaurant(e) {
    e.preventDefault();
    setError("");

    if (
      !formData.hotal.trim() ||
      !formData.address.trim() ||
      !formData.owner.trim()
    ) {
      setError("Please fill in restaurant name, address, and owner.");
      return;
    }

    setSubmitting(true);
    setRestaurants((prev) => [
      { _id: `rest-${Date.now()}`, ...formData, orders: 0 },
      ...prev,
    ]);
    setFormData({ hotal: "", address: "", owner: "", status: "Pending" });
    setShowAddModal(false);
    setSubmitting(false);
  }

  // Update Restaurant Status
  function handleStatusUpdate(id, newStatus) {
    setError("");
    setUpdatingId(id);
    setRestaurants((prev) =>
      prev.map((item) =>
        item._id === id ? { ...item, status: newStatus } : item
      )
    );
    setUpdatingId(null);
  }

  // Delete Restaurant
  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this restaurant?")) {
      return;
    }

    setError("");
    setDeletingId(id);
    setRestaurants((prev) => prev.filter((item) => item._id !== id));
    setDeletingId(null);
  }

  // Restaurant Status Buttons
  function StatusActions({ item }) {
    return (
      <div className="flex items-center gap-2">
        {item.status !== "Live" ? (
          <button
            type="button"
            disabled={updatingId === item._id}
            onClick={() => handleStatusUpdate(item._id, "Live")}
            className={`font-inter cursor-pointer rounded-full px-3 py-1.5 text-xs disabled:opacity-50 ${statusStyles.approve}`}
          >
            {updatingId === item._id ? "Updating..." : "Approve"}
          </button>
        ) : (
          <button
            type="button"
            disabled={updatingId === item._id}
            onClick={() => handleStatusUpdate(item._id, "Suspended")}
            className={`font-inter cursor-pointer rounded-full px-3 py-1.5 text-xs disabled:opacity-50 ${statusStyles.request}`}
          >
            {updatingId === item._id ? "Updating..." : "Suspend"}
          </button>
        )}

        <button
          type="button"
          disabled={deletingId === item._id}
          onClick={() => handleDelete(item._id)}
          className="font-inter cursor-pointer rounded-full bg-red-100 px-3 py-1.5 text-xs text-red-700 hover:bg-red-200 disabled:opacity-50"
        >
          {deletingId === item._id ? "Deleting..." : "Delete"}
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm md:text-lg">
          Manage partner restaurants and approvals.
        </p>

        <button
          type="button"
          onClick={() => {
            setError("");
            setShowAddModal(true);
          }}
          className="cursor-pointer whitespace-nowrap rounded-full bg-(--brand) px-4 py-2 text-sm font-semibold text-(--white)"
        >
          + Add Restaurant
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <p className="mt-3 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}

      {/* Desktop Table */}
      <div className="my-5 hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:block">
        <table className="w-full border-collapse text-left">
          <thead className="bg-slate-50">
            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="font-inter px-5 py-3.5">RESTAURANT</th>
              <th className="font-inter px-5 py-3.5">OWNER</th>
              <th className="font-inter px-5 py-3.5">ORDERS</th>
              <th className="font-inter px-5 py-3.5">STATUS</th>
              <th className="font-inter px-5 py-3.5">ACTION</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-(--border-color)">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                  Loading restaurants...
                </td>
              </tr>
            ) : restaurants.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                  No restaurants found.
                </td>
              </tr>
            ) : (
              restaurants.map((item) => (
                <tr key={item._id} className="transition-colors hover:bg-(--bg)">
                  <td className="px-5 py-5">
                    <div className="flex items-center gap-2">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-(--brand) font-bold text-(--white)">
                        {item.hotal?.charAt(0).toUpperCase()}
                      </div>

                      <div className="font-inter">
                        <h3 className="font-semibold">{item.hotal}</h3>
                        <p className="text-sm">{item.address}</p>
                      </div>
                    </div>
                  </td>

                  <td className="font-inter p-5 text-(--muted)">
                    <span className="inline-flex rounded-full text-sm font-semibold">
                      {item.owner}
                    </span>
                  </td>

                  <td className="font-inter px-5 py-5 text-sm font-semibold text-(--muted)">
                    {item.orders ?? 0}
                  </td>

                  <td className="font-inter px-5 py-5 text-sm font-semibold">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        statusStyles[item.status] || statusStyles.Pending
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-5">
                    <StatusActions item={item} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Restaurant List */}
      <div className="my-5 block overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm md:hidden">
        {loading ? (
          <p className="px-5 py-6 text-center text-sm text-slate-500">
            Loading restaurants...
          </p>
        ) : restaurants.length === 0 ? (
          <p className="px-5 py-6 text-center text-sm text-slate-500">
            No restaurants found.
          </p>
        ) : (
          <div className="divide-y divide-(--border-color)">
            {restaurants.map((item) => (
              <div
                key={item._id}
                className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-(--bg)"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-(--brand) font-bold text-(--white)">
                      {item.hotal?.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 font-inter">
                      <h3 className="truncate font-semibold">{item.hotal}</h3>
                      <p className="truncate text-sm">
                        {item.address} • {item.owner}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      statusStyles[item.status] || statusStyles.Pending
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-(--muted)">
                    Orders: {item.orders ?? 0}
                  </p>

                  <StatusActions item={item} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Restaurant Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-(--white) shadow-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-4">
              <h2 className="text-lg font-bold">
                Add New Restaurant
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setError("");
                }}
                className="rounded-full bg-(--danger-bg) p-1 text-xl text-(--danger)"
              >
                <RxCross2 />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddRestaurant} className="space-y-4 p-5">

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Restaurant Name
                </label>

                <input
                  type="text"
                  name="hotal"
                  value={formData.hotal}
                  onChange={handleChange}
                  placeholder="Enter restaurant name"
                  className="w-full rounded-lg border border-(--border-color) px-3 py-2 outline-none focus:border-(--brand)"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter restaurant address"
                  className="w-full rounded-lg border border-(--border-color) px-3 py-2 outline-none focus:border-(--brand)"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Owner Name
                </label>

                <input
                  type="text"
                  name="owner"
                  value={formData.owner}
                  onChange={handleChange}
                  placeholder="Enter owner name"
                  className="w-full rounded-lg border border-(--border-color) px-3 py-2 outline-none focus:border-(--brand)"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-(--border-color) px-3 py-2 outline-none focus:border-(--brand)"
                >
                  <option value="Pending">Pending</option>
                  <option value="Live">Live</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setError("");
                  }}
                  className="cursor-pointer rounded-full border border-(--border-color) px-4 py-2 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-full bg-(--brand) px-5 py-2 text-sm font-semibold text-(--white) disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Add Restaurant"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Restaurants;
