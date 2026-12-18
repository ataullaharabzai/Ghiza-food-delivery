import { NavLink, Link } from "react-router-dom";
import {
  Bell,
  ShoppingCart,
  Search,
  MapPin,
  ChevronDown,
  Utensils,
  Settings,
} from "lucide-react";
import { useCard } from "../contexts/CheckCardContext";

const routes = [
  { to: "/home", label: "Browse" },
  { to: "/orders", label: "Orders" },
  { to: "/favorite", label: "Favorites" },
  { to: "/wallet", label: "Wallet" },
];

function Header() {
  const { cartItems } = useCard();

  const cartCount = cartItems.reduce(
    (acc, curr) => acc + (curr.quantity || 1),
    0,
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-(--bg) backdrop-blur-md">
      <div className="hidden lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
          <Link to="/home" className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--primary) text-white">
              <Utensils size={22} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-(--primary)">
              Ghiza
            </span>
          </Link>

          <button
            type="button"
            className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-gray-50"
          >
            <MapPin size={21} className="text-(--primary)" />
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-(--metadata)">
                DELIVER TO
              </p>
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-gray-800">
                  Home
                </span>
                <ChevronDown size={14} />
              </div>
            </div>
          </button>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-(--bg) px-4 py-3 transition focus-within:border-(--primary) focus-within:ring-2 focus-within:ring-(--primary)/10"
          >
            <Search size={20} className="shrink-0 text-(--metadata)" />
            <input
              type="search"
              placeholder="Search restaurants and meals..."
              aria-label="Search restaurants and meals"
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-(--metadata)"
            />
          </form>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-gray-50 p-1 text-sm">
            <button
              type="button"
              className="rounded-md bg-white px-3 py-2 font-semibold text-(--primary) shadow-sm"
            >
              English
            </button>
            <button
              type="button"
              className="rounded-md px-3 py-2 text-(--metadata) transition hover:text-(--primary)"
            >
              پښتو
            </button>
          </div>

          <Link
            to="/notifications"
            aria-label="Notifications"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-gray-600 transition hover:bg-(--highlight) hover:text-(--primary)"
          >
            <Bell size={22} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-(--metadata) hover:text-(--primary) transition hover:bg-(--primary)/15"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/settings"
            aria-label="My profile"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-(--primary) font-bold text-white transition hover:opacity-90"
          >
            <Settings size={21} />
          </Link>
        </div>

        <nav className="border-t border-gray-100">
          <div className="mx-auto flex max-w-7xl items-center gap-8 px-6">
            {routes.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `border-b-2 py-3 text-sm transition ${
                    isActive
                      ? "border-(--primary) font-semibold text-(--primary)"
                      : "border-transparent text-(--metadata) hover:text-(--primary)"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>

      <div className="px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/home"
              className="shrink-0 text-2xl font-extrabold tracking-tight text-(--primary)"
            >
              Ghiza
            </Link>

            <div className="h-8 w-px shrink-0 bg-gray-200" />

            <button
              type="button"
              className="flex min-w-0 items-center gap-1.5 text-left"
            >
              <MapPin size={18} className="shrink-0 text-(--primary)" />
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-(--metadata)">
                  Deliver to
                </p>
                <div className="flex items-center gap-1">
                  <span className="max-w-24 truncate text-sm font-semibold text-gray-800">
                    Home
                  </span>
                  <ChevronDown size={13} className="shrink-0" />
                </div>
              </div>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Link
              to="/notifications"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-(--primary)/10 text-(--primary) transition hover:bg-gray-100"
            >
              <Bell size={21} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-(--primary)/10 text-(--primary) transition hover:bg-(--primary)/15"
            >
              <ShoppingCart size={21} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-4 flex items-center gap-3 rounded-xl border border-gray-200 bg-(--bg) px-4 py-3 focus-within:border-(--primary) focus-within:ring-2 focus-within:ring-(--primary)/10"
        >
          <Search size={20} className="shrink-0 text-(--metadata)" />
          <input
            type="search"
            placeholder="Search food or restaurants..."
            aria-label="Search food or restaurants"
            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-(--metadata)"
          />
        </form>
      </div>
    </header>
  );
}

export default Header;
