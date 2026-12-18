import React, { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import { FaAngleRight } from "react-icons/fa";
import Logout from './Logout';
function More({ setPageTitle }) {
    const navigate = useNavigate();
    const navItems = [
        { name: "Discounts ", path: "/discounts", icon: FaAngleRight },
        { name: "Users & roles", path: "/users&roles", icon: FaAngleRight },
        { name: "Restaurants", path: "/restaurants", icon: FaAngleRight },
        { name: "Reviews", path: "/reviews", icon: FaAngleRight },
        { name: "Payouts", path: "/payouts", icon: FaAngleRight },
        { name: "Settings", path: "/settings", icon: FaAngleRight },
    ];

     function handleLogout() {
        localStorage.removeItem("isLoggedIn");
        navigate("/login", { replace: true });
    }
    return (
        <>
            <div className={`rounded-lg overflow-hidden w-full border-(--border-color) bg-(--white) shadow-lg md:hidden `}>
                <nav className=" flex flex-col w-full items-center justify-around">
                    <table className="w-full border-collapse text-left">
                        <tbody>
                            {navItems.map(({ name, path, icon: Icon }) => (
                                <tr key={name} className="border-b border-(--border-color)">
                                    <td className="py-3">
                                        <NavLink
                                            to={path}
                                            end={path === "/"}
                                            onClick={() => setPageTitle(name)}
                                            className={({ isActive }) =>
                                                `flex items-center justify-between rounded-lg px-3 py-3 ${isActive
                                                    ? "bg-(--brand-soft) text-(--brand)"
                                                    : "text-(--dark) hover:bg-(--bg)"}`}>
                                            <div>
                                                <h1 className="text-sm font-medium">{name}</h1>
                                                <span className="text-xs font-semibold text-(--muted)">Open</span>
                                            </div>
                                            <Icon size={22} />
                                        </NavLink>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </nav>
            </div>

            <div className='my-5 p-3 rounded-lg overflow-hidden w-full border-(--border-color) bg-(--white) shadow-lg md:hidden '>
                <div className='flex justify-start items-center gap-5'>
                    <div className='w-10 h-10 rounded-full bg-linear-to-r from-teal-600 to-slate-700 text-(--white) text-bold
                     flex text-center items-center justify-center'>RK</div>
                    <div>
                        <h1 className='font-inter text-md font-semibold '>Rafiq Khan</h1>
                        <p className='font-inter text-(--muted) leading-4'>Super admin</p>
                    </div>
                </div>
            </div>
            <div>
                <button className={`w-full rounded-full text-md font-semibold bg-(--danger-bg) text-(--danger) py-2 flex justify-center items-center `}>
                    <Logout/>
                </button>
            </div>
        </>

    )
}

export default More