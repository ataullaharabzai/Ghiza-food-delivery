import { ArrowLeft, ShoppingBag, ShoppingCart, Trash } from "lucide-react";
import { useCard } from "../contexts/CheckCardContext";
import { NavLink, useNavigate } from "react-router-dom";

function Cart() {
  const { cartItems, removeCard } = useCard();

  const itemCount = cartItems.reduce(
    (count, item) => count + (item.quantity || 1),
    0,
  );
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + (item.unitPrice ?? item.price) * (item.quantity || 1),
    0,
  );

  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-(--bg) px-4 py-8 text-(--text) sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-7 border-b border-(--border) pb-5 sm:mb-9 sm:pb-6">
          <NavLink
            to={`/home`}
            className="text-sm flex items-center gap-2 font-semibold text-(--metadata)"
          >
            <ArrowLeft />
            Continue Shopping
          </NavLink>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h1 className="text-2xl font-bold sm:text-3xl">Your cart</h1>
            <p className="pb-1 text-sm text-(--metadata)">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>
        </header>

        {cartItems.length === 0 ? (
          <section className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-(--border) bg-(--surface) px-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-(--highlight) text-(--primary)">
              <ShoppingBag size={24} />
            </span>
            <h2 className="mt-4 text-lg font-semibold">Your cart is empty</h2>
            <p className="mt-1 text-sm text-(--metadata)">
              Buy your favorite foods to list here.
            </p>
          </section>
        ) : (
          <>
            <section
              aria-label="Cart items"
              className="grid grid-cols-1 md:grid-cols-2 gap-2.5"
            >
              {cartItems.map((item, index) => {
                const quantity = item.quantity || 1;

                const unitPrice = item.unitPrice ?? item.price;

                return (
                  <article
                    key={`${item.id}-${index}`}
                    className="flex min-w-0 gap-4 rounded-2xl border border-(--border) bg-(--surface) p-3 shadow-sm sm:gap-5 sm:p-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-24 shrink-0 rounded-xl object-cover sm:size-28"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-1 sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold sm:text-lg">
                          {item.name}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-sm leading-5 text-(--metadata)">
                          {item.description}
                        </p>
                        <p className="mt-2 text-xs font-medium text-(--metadata)">
                          Quantity: {quantity}
                        </p>
                        {(item.portion || item.spice || item.extras?.length > 0) && (
                          <p className="mt-1 text-xs text-(--metadata)">
                            {[item.portion, item.spice, ...((item.extras || []).map((extra) => extra.item))]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-baseline justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                        <p className="text-xs text-(--metadata)">
                          AFN {unitPrice} each
                        </p>
                        <p className="text-base font-bold text-(--primary)">
                          AFN {unitPrice * quantity}
                        </p>
                      </div>
                    </div>
                    <div>
                      <button onClick={() => removeCard(item.id)} className="bg-(--color-danger-bg) text-(--color-danger) p-2 rounded-sm">
                        <Trash size={20}/>
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>

            <section
              aria-label="Cart summary"
              className="mt-6 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:mt-8 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--border) pb-4">
                <div>
                  <h2 className="text-lg font-semibold">Order summary</h2>
                  <p className="mt-1 text-sm text-(--metadata)">
                    {itemCount} {itemCount === 1 ? "item" : "items"} in your
                    cart
                  </p>
                </div>
                <ShoppingBag size={21} className="text-(--primary)" />
              </div>
              <div className="flex items-center justify-between gap-4 pt-4">
                <span className="text-sm text-(--metadata)">Subtotal</span>
                <span className="text-sm font-medium">AFN {subtotal}</span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-(--border) pt-4">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold text-(--primary)">
                  AFN {subtotal}
                </span>
              </div>
            </section>
            <button onClick={() => navigate('/checkout')} className="w-full bg-(--primary) text-(--surface) py-2.5 md:py-3 mt-5 rounded-sm md:text-lg flex items-center justify-center gap-2">
              Checkout
              <ShoppingCart size={20} />
            </button>
          </>
        )}
      </div>
    </main>
  );
}

export default Cart;
