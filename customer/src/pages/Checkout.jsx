import { useEffect, useState } from "react";
import {
  Bike,
  CheckCircle2,
  Circle,
  Clock3,
  CreditCard,
  HandCoins,
  House,
  Loader2,
  MapPinHouse,
  Store,
  Wallet,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useCard } from "../contexts/CheckCardContext";
import BackButton from "../components/BackButton";
import axios from "axios";

const paymentMethods = ["HesabPay", "Cash on delivery", "Ghiza wallet"];
const tips = [0, 20, 50, 100];

function Checkout() {
  const navigate = useNavigate();
  const { mode } = useParams();
  const { cartItems } = useCard();
  const isPickup = mode === "pickup";
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [restaurant, setRestaurant] = useState("");
  const [food, setFood] = useState([]);
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);
  const [addressError, setAddressError] = useState("");
  const [scheduleLater, setScheduleLater] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("HesabPay");
  const [hesabPayPhone, setHesabPayPhone] = useState("");
  const [tip, setTip] = useState(50);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const today = new Date();
  const minimumDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  useEffect(() => {
    if (isPickup) {
      return;
    }

    async function getAddresses() {
      setIsLoadingAddresses(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/addresses/getAddress`,
          { withCredentials: true },
        );
        const addressList = Array.isArray(response.data)
          ? response.data
          : (response.data.addresses ?? response.data.data);

        if (!Array.isArray(addressList)) {
          throw new Error("Could not load your saved addresses.");
        }

        const savedAddresses = addressList.map((item) => ({
          id: item._id,
          title: item.location,
          address: item.street,
          isDefault: item.isDefault,
        }));
        setAddresses(savedAddresses);
        const defaultAddress =
          savedAddresses.find((item) => item.isDefault) || savedAddresses[0];
        setSelectedAddressId(defaultAddress?.id || "");
        setAddressError("");
      } catch (error) {
        const message = error.response?.data?.message || error.message;
        setAddressError(message);
      } finally {
        setIsLoadingAddresses(false);
      }
    }

    getAddresses();
  }, [isPickup]);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + (item.unitPrice ?? item.price) * (item.quantity || 1),
    0,
  );

  const deliveryFee = isPickup ? 0 : Number(restaurant?.deliveryFee);
  console.log(deliveryFee)

  const total = subtotal + deliveryFee + (isPickup ? 0 : tip);

  const pickupRestaurant =
    cartItems.find((item) => item.restaurant)?.restaurant || "Ghiza kitchen";
  const selectedAddress = addresses.find(
    (item) => item.id === selectedAddressId,
  );

  function selectMode(nextMode) {
    navigate(nextMode === "pickup" ? "/checkout/pickup" : "/checkout");
  }

  const submitOrder = async () => {
    setSubmitError("");
    if (!isPickup && !selectedAddress) {
      setSubmitError("Please add or select a delivery address.");
      return;
    }
    if (scheduleLater && (!scheduledDate || !scheduledTime)) {
      setSubmitError("Please choose both a date and time.");
      return;
    }
    if (paymentMethod === "HesabPay" && !hesabPayPhone.trim()) {
      setSubmitError(
        "Enter the phone number registered to your HesabPay wallet.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = {
        items: cartItems.map((item) => ({
          foodId: item.foodId,
          portion: item.portion,
          spice: item.spice,
          extras: item.extras,
          quantity: item.quantity,
          note: item.note,
        })),
        address: isPickup ? null : selectedAddressId,
        note,
        tip: isPickup ? 0 : tip,
        payment: paymentMethod,
        when: scheduleLater ? "Schedule for later" : "As soon as possible",
        orderType: isPickup ? "Pickup" : "Delivery",
      };
      console.log(formData.items);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/order/orders`,
        formData,
        {
          withCredentials: true,
        },
      );

      console.log(response.data.message);
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      console.error(message);
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    async function getFoodAndRestaurantRelatedData() {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/food/foods`,
          { withCredentials: true },
        );

        const foods = response.data.data;

        setFood(foods);

        const cartRestaurantId = cartItems[0]?.restaurant;

        const restaurantData = foods.find(
          (item) =>
            item.restaurant?._id?.toString() === cartRestaurantId?.toString(),
        )?.restaurant;

        if (!restaurantData) {
          throw new Error("Restaurant not found");
        }

        setRestaurant(restaurantData);
      } catch (error) {
        console.error(
          "Failed to fetch restaurant:",
          error.response?.data?.message || error.message,
        );
      }
    }

    if (cartItems.length > 0) {
      getFoodAndRestaurantRelatedData();
    }
  }, [cartItems]);

  return (
    <div className="min-h-screen bg-(--bg) pb-20 text-(--text) md:pb-10">
      <main className="mx-auto max-w-xl px-4 py-5">
        <div className="mb-4 flex items-center gap-2">
          <BackButton fallback="/cart" />
          <h1 className="text-2xl font-bold">Checkout</h1>
        </div>

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-2">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Delivery", value: "delivery", Icon: Bike },
              { label: "Pickup", value: "pickup", Icon: Store },
            ].map(({ label, value, Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={isPickup === (value === "pickup")}
                onClick={() => selectMode(value)}
                className={`flex items-center justify-center gap-2 rounded-full border py-2 text-sm font-medium ${
                  isPickup === (value === "pickup")
                    ? "border-(--primary) bg-(--highlight) text-(--primary)"
                    : "border-transparent text-(--metadata)"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-(--metadata)">
              {isPickup ? <Store size={15} /> : <MapPinHouse size={15} />}
              {isPickup ? "Pickup location" : "Delivery address"}
            </p>
            {!isPickup && addresses.length > 0 && (
              <label className="text-xs font-medium text-(--primary)">
                <span className="sr-only">Choose address</span>
                <select
                  value={selectedAddressId}
                  onChange={(event) => setSelectedAddressId(event.target.value)}
                  className="max-w-32 cursor-pointer bg-transparent text-right outline-none"
                >
                  {addresses.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                      {item.isDefault ? " (Default)" : ""}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-(--highlight)">
              {isPickup ? (
                <Store size={20} className="text-(--primary)" />
              ) : (
                <House size={20} className="text-(--primary)" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold">
                {isPickup
                  ? pickupRestaurant
                  : isLoadingAddresses
                    ? "Loading addresses..."
                    : selectedAddress?.title || "No saved address"}
              </p>
              <p className="text-xs leading-5 text-(--metadata)">
                {isPickup
                  ? "Collect your order from the restaurant"
                  : selectedAddress?.address ||
                    addressError ||
                    "Add an address to continue."}
              </p>
            </div>
          </div>
        </section>

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-(--metadata)">
            <Clock3 size={15} />
            {isPickup ? "Pickup time" : "Delivery time"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={!scheduleLater}
              onClick={() => setScheduleLater(false)}
              className={`rounded-lg border p-2 text-left ${
                !scheduleLater
                  ? "border-(--primary) bg-(--highlight)"
                  : "border-(--border)"
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold">
                {!scheduleLater ? (
                  <CheckCircle2 size={14} className="text-(--primary)" />
                ) : (
                  <Circle size={14} className="text-(--metadata)" />
                )}
                As soon as possible
              </span>
              <span className="mt-1 block pl-5 text-[10px] text-(--metadata)">
                {isPickup ? "Ready in about 20-30 min" : "Arrives in 30-40 min"}
              </span>
            </button>
            <button
              type="button"
              aria-pressed={scheduleLater}
              onClick={() => setScheduleLater(true)}
              className={`rounded-lg border p-2 text-left ${
                scheduleLater
                  ? "border-(--primary) bg-(--highlight)"
                  : "border-(--border)"
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold">
                {scheduleLater ? (
                  <CheckCircle2 size={14} className="text-(--primary)" />
                ) : (
                  <Circle size={14} className="text-(--metadata)" />
                )}
                Schedule for later
              </span>
              <span className="mt-1 block pl-5 text-[10px] text-(--metadata)">
                Choose date and time
              </span>
            </button>
          </div>
          {scheduleLater && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              <label className="grid gap-1 text-xs text-(--metadata)">
                Date
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(event) => setScheduledDate(event.target.value)}
                  min={minimumDate}
                  className="min-h-10 rounded-md border border-(--border) px-2 text-sm text-(--text)"
                />
              </label>
              <label className="grid gap-1 text-xs text-(--metadata)">
                Time
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(event) => setScheduledTime(event.target.value)}
                  className="min-h-10 rounded-md border border-(--border) px-2 text-sm text-(--text)"
                />
              </label>
            </div>
          )}
        </section>

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-(--metadata)">
            <CreditCard size={15} />
            Payment
          </p>
          <div className="space-y-2">
            {paymentMethods.map((method) => (
              <button
                key={method}
                type="button"
                aria-pressed={paymentMethod === method}
                onClick={() => setPaymentMethod(method)}
                className={`flex w-full items-center gap-3 rounded-lg border p-2 text-left ${
                  paymentMethod === method
                    ? "border-(--primary) bg-(--highlight)"
                    : "border-(--border)"
                }`}
              >
                {paymentMethod === method ? (
                  <CheckCircle2 size={15} className="text-(--primary)" />
                ) : (
                  <Circle size={15} className="text-(--metadata)" />
                )}
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-(--surface)">
                  {method === "Ghiza wallet" ? (
                    <Wallet size={16} className="text-(--primary)" />
                  ) : (
                    <span className="text-[9px] font-bold">
                      {method === "Cash on delivery" ? "AFN" : "H"}
                    </span>
                  )}
                </span>
                <span>
                  <span className="block text-xs font-semibold">{method}</span>
                  <span className="block text-[10px] text-(--metadata)">
                    {method === "HesabPay"
                      ? "Pay from your HesabPay wallet"
                      : method === "Cash"
                        ? isPickup
                          ? "Pay when collecting your order"
                          : "Pay the courier in AFN"
                        : "Balance AFN 1,250"}
                  </span>
                </span>
              </button>
            ))}
          </div>
          {paymentMethod === "HesabPay" && (
            <label className="mt-3 grid gap-1 text-xs text-(--metadata)">
              HesabPay wallet phone number
              <input
                type="tel"
                value={hesabPayPhone}
                onChange={(event) => setHesabPayPhone(event.target.value)}
                placeholder="Phone number linked to your wallet"
                autoComplete="tel"
                className="min-h-10 rounded-md border border-(--border) bg-(--surface) px-3 text-sm text-(--text)"
              />
              <span className="text-[10px]">
                You will not be asked to enter your wallet PIN here.
              </span>
            </label>
          )}
        </section>

        {!isPickup && (
          <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-(--metadata)">
              <HandCoins size={15} />
              Tip the rider
            </p>
            <div className="grid grid-cols-4 gap-2">
              {tips.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  aria-pressed={tip === amount}
                  onClick={() => setTip(amount)}
                  className={`rounded-lg border py-2 text-xs ${
                    tip === amount
                      ? "border-(--primary) bg-(--highlight) font-semibold text-(--primary)"
                      : "border-(--border)"
                  }`}
                >
                  {amount === 0 ? "No tip" : `AFN ${amount}`}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
          <label
            htmlFor="kitchen-note"
            className="mb-2 block text-xs font-medium uppercase tracking-wide text-(--metadata)"
          >
            Note for the kitchen
          </label>
          <textarea
            id="kitchen-note"
            rows={2}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="e.g. no onions, extra napkins"
            className="w-full resize-none rounded-md border border-(--border) bg-(--surface) px-3 py-2 text-sm outline-none placeholder:text-(--metadata) focus:border-(--primary)"
          />
        </section>

        <section className="mb-3 rounded-xl border border-(--border) bg-(--surface) p-3">
          <div className="flex justify-between text-sm">
            <span className="text-(--metadata)">Items</span>
            <span>AFN {subtotal}</span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-(--metadata)">
              {isPickup ? "Pickup" : "Delivery"}
            </span>
            <span>{deliveryFee ? `AFN ${deliveryFee}` : "Free delivery"}</span>
          </div>
          {!isPickup && (
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-(--metadata)">Rider tip</span>
              <span>{tip ? `AFN ${tip}` : "AFN 0"}</span>
            </div>
          )}
          <div className="mt-3 flex justify-between border-t border-(--border) pt-3 font-semibold">
            <span>Total</span>
            <span className="text-(--primary)">AFN {total}</span>
          </div>
        </section>

        {submitError && (
          <p role="alert" className="mb-3 text-sm text-red-600">
            {submitError}
          </p>
        )}

        <button
          type="button"
          onClick={submitOrder}
          disabled={
            cartItems.length === 0 ||
            isSubmitting ||
            (!isPickup && isLoadingAddresses) ||
            (!isPickup && addresses.length === 0)
          }
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-(--primary) py-3 text-sm font-semibold text-white transition hover:bg-(--primary-hover) disabled:cursor-not-allowed disabled:opacity-50"
        >
          {cartItems.length === 0
            ? "Your cart is empty"
            : isSubmitting
              ? "Placing order..."
              : "Place order"}
          {isSubmitting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <CheckCircle2 size={18} />
          )}
        </button>
      </main>
    </div>
  );
}

export default Checkout;
