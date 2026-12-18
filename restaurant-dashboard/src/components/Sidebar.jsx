import React from 'react';
import { NavLink } from 'react-router-dom';
import "../App.css";
import Logout from '../pages/Logout';

function Sidebar({ className = "", setPageTitle }) {
    const navLinks = [
        ["Dashboard", "/"],
        ["Orders", "/orders"],
        ["Menu", "/menu"],
        ["Discount Codes", "/discounts"],
        ["Users & Roles", "/users_roles"],
        ["Restaurants", "/restaurants"],
        ["Reviews", "/reviews"],
        ["Payouts", "/payouts"],
        ["Settings", "/settings"]
    ];

    return (
        <aside className={`fixed top-0 left-0 z-50 flex h-screen w-62.5 flex-col overflow-hidden border-r border-gray-200 bg-white ${className}`}>
            <div className="flex flex-col border-b border-gray-200 p-4">
                <h1 className='text-xl font-bold text-gray-950'>Ghiza Console </h1>
                <span className="text-sm font-medium text-gray-600">All 4 restaurants</span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [&::-webkit-scrollbar]:hidden">
                <nav className="flex flex-col gap-1">
                    {navLinks.map(([label, path]) => (
                        <NavLink
                            key={label}
                            to={path}
                            end={path === "/"}
                            onClick={() => setPageTitle(label)}
                            className={({ isActive }) =>
                                `block rounded-lg px-4 py-2.5 text-justify text-sm font-medium transition-colors ${isActive
                                    ? "bg-blue-50 text-blue-900"
                                    : "text-gray-800 hover:bg-gray-100 hover:text-gray-900"
                                }`
                            }
                        >
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>
            <div className='px-5 py-2 flex flex-col border-t border-gray-200 '>
                <div className='flex justify-start items-center gap-2'>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-(--warn) text-white font-bold">RK</div>
                    <div>
                        <h1 className='text-md font-bold'>Rafiq Khan</h1>
                        <span className='text-sm'>Super admin</span>
                    </div>
                </div>
                <div className='border border-gray-300 my-2 rounded-full bg-black/10 hover:bg-red-200 text-md font-medium flex items-center justify-center'>
                    <Logout />
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
