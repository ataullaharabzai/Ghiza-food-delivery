import AddressCard from "../components/AddressCard";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import BackButton from "../components/BackButton";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Toast from "../components/Toast";

function Address() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [place, setPlace] = useState("");
  const [street, setStreet] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editPlace, setEditPlace] = useState("");
  const [editStreet, setEditStreet] = useState("");
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [updatingAddressId, setUpdatingAddressId] = useState(null);
  const [removingAddressId, setRemovingAddressId] = useState(null);
  const [toast, setToast] = useState(null);
  const closeToast = useCallback(() => setToast(null), []);

  function showToast(message, type = "success") {
    setToast({ message, type });
  }

  const isFirstAddress = addresses.length === 0;

  // Set an address
  async function addAddress(event) {
    event.preventDefault();
    setIsAddingAddress(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/addresses/addAddress`,
        {
          location: place,
          street: street,
          isDefault: isFirstAddress,
        },
        {
          withCredentials: true,
        },
      );
      showToast(response.data?.message || "Address added successfully.");
      setPlace("");
      setStreet("");
      setShowForm(false);
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          "An error occurred while adding the address.",
        "error",
      );
    } finally {
      setIsAddingAddress(false);
    }
  }

  // Get all addresses
  useEffect(() => {
    async function getAddresses() {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/addresses/getAddress`,
          {
            withCredentials: true,
          },
        );
        const addressList = Array.isArray(response.data)
          ? response.data
          : (response.data.addresses ?? response.data.data);

        if (!Array.isArray(addressList)) {
          throw new Error("Your profile does not contain an address.");
        }

        setAddresses(
          addressList.map((item) => ({
            id: item._id,
            title: item.location,
            address: item.street,
            icon: item.location.charAt(0).toUpperCase(),
            isDefault: item.isDefault,
          })),
        );
      } catch (error) {
        showToast(
          error.response?.data?.message ||
            error.message ||
            "Failed to display addresses.",
          "error",
        );
      } finally {
        setIsLoadingAddresses(false);
      }
    }
    getAddresses();
  }, []);

  // Update an address
  async function saveAddress(event, index) {
    event.preventDefault();
    setIsSavingAddress(true);

    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_URL}/addresses/update/${addresses[index].id}`,
        {
          editPlace,
          editStreet,
        },
        { withCredentials: true },
      );

      showToast(response.data?.message || "Address updated successfully.");

      setAddresses(
        addresses.map((item, addressIndex) =>
          addressIndex === index
            ? {
                ...item,
                title: editPlace,
                address: editStreet,
                icon: editPlace.charAt(0).toUpperCase(),
              }
            : item,
        ),
      );
      setEditingIndex(null);
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          "An error occurred while updating the address.",
        "error",
      );
    } finally {
      setIsSavingAddress(false);
    }
  }

  // Make another address as default
  const setDefaultAddress = async (addressId) => {
    setUpdatingAddressId(addressId);

    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_URL}/addresses/default/${addressId}`,
        {},
        { withCredentials: true },
      );

      setAddresses((prev) =>
        prev.map((item) => ({ ...item, isDefault: item.id === addressId })),
      );

      showToast(
        response.data?.message || "Default address set successfully.",
      );
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          "An error occurred while setting the default address.",
        "error",
      );
    } finally {
      setUpdatingAddressId(null);
    }
  };

  // Remove the address
  async function removeAddress(index) {
    const addressId = addresses[index].id;
    setRemovingAddressId(addressId);

    try {
      const response = await axios.delete(
          `${import.meta.env.VITE_API_URL}/addresses/remove/${addressId}`,
        { withCredentials: true },
      );
      showToast(response.data?.message || "Address removed successfully.");
      setAddresses((prev) => prev.filter((_, id) => id !== index));
      setEditingIndex(null);
    } catch (error) {
      showToast(
        error.response?.data?.message ||
          "An error occurred while removing the address.",
        "error",
      );
    } finally {
      setRemovingAddressId(null);
    }
  }

  return (
    <div className="p-6 min-h-screen bg-(--bg)">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
      <header>
        <BackButton fallback="/settings" className="mb-4" />
        <h1 className="text-2xl font-bold">Addresses</h1>
      </header>
      <div className="mt-6 space-y-3">
        {isLoadingAddresses ? (
          <div className="flex items-center justify-center gap-2 py-8 text-(--metadata)">
            <Loader2 size={20} className="animate-spin" />
            Loading addresses...
          </div>
        ) : addresses.map((item, index) => (
          <div key={item.id || `${item.title}-${index}`}>
            <AddressCard
              title={item.title}
              address={item.address}
              icon={item.icon}
              isDefault={item.isDefault}
              isUpdating={updatingAddressId === item.id}
              onSetDefault={() => setDefaultAddress(item.id)}
              onEdit={() => {
                setEditingIndex(index);
                setEditPlace(item.title);
                setEditStreet(item.address);
              }}
            />
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => removeAddress(index)}
                disabled={removingAddressId === item.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100"
              >
                {removingAddressId === item.id ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Trash2 size={14} />
                )}
                {removingAddressId === item.id
                  ? "Removing..."
                  : "Remove address"}
              </button>
            </div>
            {editingIndex === index && (
              <form
                onSubmit={(event) => saveAddress(event, index)}
                className="mt-3 space-y-3"
              >
                <input
                  value={editPlace}
                  onChange={(event) => setEditPlace(event.target.value)}
                  placeholder="Place"
                  aria-label="Place"
                  required
                  className="w-full rounded-sm border border-(--border) bg-(--surface) px-3 py-2 text-(--text)"
                />
                <input
                  value={editStreet}
                  onChange={(event) => setEditStreet(event.target.value)}
                  placeholder="Street"
                  aria-label="Street"
                  required
                  className="w-full rounded-sm border border-(--border) bg-(--surface) px-3 py-2 text-(--text)"
                />
                <button
                  type="submit"
                  disabled={isSavingAddress}
                  className="rounded-sm bg-(--primary) px-5 py-2 text-sm text-(--surface)"
                >
                  <span className="inline-flex items-center gap-2">
                    {isSavingAddress && (
                      <Loader2 size={15} className="animate-spin" />
                    )}
                    {isSavingAddress ? "Saving..." : "Save"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingIndex(null)}
                  disabled={isSavingAddress}
                  className="ml-3 rounded-sm border border-(--border) px-5 py-2 text-sm text-(--text)"
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        ))}
      </div>
      <div className="w-full">
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="mt-3 w-full py-2.5 rounded-sm text-sm bg-(--primary) text-(--surface) flex items-center justify-center gap-2 active:scale-98"
        >
          <PlusCircle size={17} />
          Add new Address
        </button>
        {showForm && (
          <form onSubmit={addAddress} className="mt-3 space-y-3">
            <input
              value={place}
              onChange={(event) => setPlace(event.target.value)}
              placeholder="Place"
              aria-label="Place"
              required
              className="w-full rounded-sm border border-(--border) bg-(--surface) px-3 py-2 text-(--text)"
            />
            <input
              value={street}
              onChange={(event) => setStreet(event.target.value)}
              placeholder="Street"
              aria-label="Street"
              required
              className="w-full rounded-sm border border-(--border) bg-(--surface) px-3 py-2 text-(--text)"
            />
            <button
              type="submit"
              disabled={isAddingAddress}
              className="rounded-sm bg-(--primary) px-5 py-2 text-sm text-(--surface)"
            >
              <span className="inline-flex items-center gap-2">
                {isAddingAddress && (
                  <Loader2 size={15} className="animate-spin" />
                )}
                {isAddingAddress ? "Adding..." : "Add"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="ml-3 rounded-sm border border-(--border) px-5 py-2 text-sm text-(--text)"
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Address;
