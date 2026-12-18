import { Check, MapPin, CreditCard } from "lucide-react";
import BackButton from "../components/BackButton";

const orderItems = [
  { id: 1, quantity: 1, name: "Chicken Karahi", price: 15.0 },
  { id: 2, quantity: 3, name: "Garlic Naan", price: 6.0 },
  { id: 3, quantity: 1, name: "Raita", price: 2.5 },
];

export default function OrderDetails() {
  return (
    <div className="min-h-screen bg-(--bg) pb-32 text-(--text)">
      <main className="mx-auto w-full max-w-3xl px-5 pt-7 sm:px-8 sm:pt-10">
        <header className="mb-8 flex items-center gap-5">
          <BackButton fallback="/orders" className="rounded-md border border-(--border) bg-(--surface)" />

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Order details
          </h1>
        </header>

        <section className="mb-6 flex items-center gap-5 rounded-md bg-(--color-success-bg) p-6 py-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-(--color-success) text-(--surface)">
            <Check size={38} strokeWidth={3} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-(--color-success) sm:text-3xl">
              Delivered
            </h2>

            <p className="mt-1 text-base text-(--text) sm:text-xl">
              Oct 17, 2026 · 19:45
            </p>
          </div>
        </section>

        <section className="mb-6 rounded-md border border-(--border) bg-(--surface) p-5 sm:p-8">
          <div className="flex items-center gap-5">
            <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-md bg-(--highlight) text-3xl font-bold">
              S
            </div>

            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Spice Route</h2>

              <p className="mt-1 text-lg text-(--metadata) sm:text-xl">
                Order #47602
              </p>
            </div>
          </div>

          <div className="my-7 border-t border-(--border)" />

          <div className="space-y-5">
            {orderItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 text-lg sm:text-2xl"
              >
                <p>
                  <span className="mr-2 font-semibold">{item.quantity}×</span>
                  {item.name}
                </p>

                <span className="shrink-0">${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="my-7 border-t border-(--border)" />

          <div className="space-y-4 text-base text-(--metadata) sm:text-xl">
            <div className="flex justify-between gap-4">
              <span>Subtotal</span>
              <span>$23.50</span>
            </div>

            <div className="flex justify-between gap-4">
              <span>Delivery fee</span>
              <span>$3.40</span>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-3 rounded-md bg-(--highlight) px-5 py-5">
            <span className="text-xl font-bold sm:text-2xl">Total</span>

            <span className="text-3xl font-bold sm:text-4xl">$26.90</span>
          </div>
        </section>

        <section className="space-y-6 rounded-md border border-(--border) bg-(--surface) p-5 sm:p-8">
          <div className="flex items-center gap-5">
            <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-md bg-(--highlight) text-(--primary)">
              <MapPin size={30} />
            </div>

            <div className="min-w-0">
              <p className="text-lg text-(--metadata) sm:text-xl">
                Delivered to
              </p>

              <p className="mt-1 text-lg font-medium sm:text-2xl">
                Home · House 12, Main Street
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-md bg-(--highlight) text-(--primary)">
              <CreditCard size={30} />
            </div>

            <div>
              <p className="text-lg text-(--metadata) sm:text-xl">Paid with</p>

              <p className="mt-1 text-lg font-medium sm:text-2xl">
                Cash on delivery
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed inset-x-0 bottom-0 border-t border-(--border) bg-(--surface) px-5 py-5 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-3xl">
          <button className="w-full rounded-full bg-(--primary) px-6 py-5 text-2xl font-bold text-(--surface) transition hover:bg-(--primary-hover) sm:py-6 sm:text-3xl">
            Reorder
          </button>
        </div>
      </footer>
    </div>
  );
}
