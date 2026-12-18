import { NavLink } from "react-router-dom";
import "../App.css"
function TabletNavbar() {
  const navLinks = [
    ["Dashboard", "/"],
    ["Orders", "/orders"],
    ["Menu", "/menu"],
    ["Discount Codes", "/discounts"],
    ["Users & Roles", "/users_roles"],
    ["Restaurants", "/restaurants"],
    ["Reviews", "/reviews"],
    ["Payouts", "/payouts"],
    ["Settings", "/settings"],
  ];

  return (
    <nav className="hidden sm:flex lg:hidden h-13 w-full items-center gap-6 overflow-x-auto whitespace-nowrap border-y border-(--border-color) bg-(--bg) px-5   ">
      {navLinks.map(([label, path]) => (
        <NavLink key={path} to={path} end={path === "/"} className={({ isActive }) => `shrink-0 rounded-lg p-1.25 text-sm font-medium no-underline ${ isActive ? "bg-(--brand-bg) text-(--preparing-color)" : "text-(--muted) hover:bg-(--brand-soft)"}`}>{label}</NavLink>
      ))}
    </nav>
  );
}

export default TabletNavbar;