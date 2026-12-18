
import { NavLink } from "react-router-dom";
import { Home, Heart, ClipboardList, Settings } from "lucide-react";

const navItems = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/favorite", label: "Favorites", icon: Heart },
  { to: "/orders", label: "Orders", icon: ClipboardList },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Footer() {
  return (
    <footer className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white/95 shadow shadow-gray-400">
      <nav className="mx-auto flex w-full max-w-lg items-center justify-around px-3 pb-1 pt-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-1.5 transition-all duration-200 ${
                isActive
                  ? "bg-(--primary)/10 text-(--primary)"
                  : "text-(--metadata) hover:bg-gray-50 hover:text-(--primary)"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className="transition-transform duration-200"
                />
                <span
                  className={`text-xs ${
                    isActive ? "font-semibold" : "font-medium"
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </footer>
  );
}
