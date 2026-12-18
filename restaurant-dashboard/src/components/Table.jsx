import React, { useState } from "react";
function Table() {
    const [orders] = useState([
        { id: "#SF-5455", customer: "Khan", mode: "Delivery", placed: "12 min ago", total: "AFN 250", status: "Preparing" },
        { id: "#SF-5454", customer: "Ahmad", mode: "Pickup", placed: "25 min ago", total: "AFN 420", status: "Ready" },
    ]);
    const [loading] = useState(false);
    const [error] = useState(null);

    const statusStyles = {
        Preparing: "bg-blue-100 text-blue-700",
        New: "bg-amber-100 text-amber-700",
        Ready: "bg-emerald-100 text-emerald-700",
    };

    if (loading) return <p className="p-5 text-sm text-slate-500">Loading orders...</p>;
    if (error) return <p className="p-5 text-sm text-red-600">Error: {error}</p>;

    return (
        <>
            <div className="hidden md:block my-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <h2 className="text-base font-semibold text-slate-800">Recent Orders</h2>
                </div>
                <div className="">
                    <table className="w-full min-w-175 border-collapse text-left">
                        <thead className="bg-slate-50">
                            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                <th className="px-5 py-3.5">ORDER</th>
                                <th className="px-5 py-3.5">CUSTOMER</th>
                                <th className="px-5 py-3.5">MODE</th>
                                <th className="px-5 py-3.5">PLACED</th>
                                <th className="px-5 py-3.5">TOTAL</th>
                                <th className="px-5 py-3.5">STATUS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-(--border-color)">
                            {orders.map((order) => (
                                <tr key={order.id} className="transition-colors hover:bg-(--bg)">
                                    <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-teal-700"> {order.id}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">{order.customer}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">{order.mode}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">{order.placed}</td>
                                    <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-800">{order.total}</td>
                                    <td className="whitespace-nowrap px-5 py-4">
                                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* // MOBILE */}
            <div className="block md:hidden mt-5">
                <h2 className="text-base font-semibold text-gray-600 my-2">Recent Orders</h2>
                <table className="w-full border-collapse text-left">
                    <tbody className="flex flex-col gap-5">
                        {orders.map((order) => (
                            <tr key={order.id} className="flex justify-between items-center pr-4 transition-colors hover:bg-slate-50 shadow-sm  bg-(--bg) rounded-xl">
                                <td className="whitespace-nowrap px-5 py-4 text-sm  ">
                                    <div className="flex gap-2">
                                        <span className="text-teal-700 font-bold">{order.id}</span><span className="font-semibold text-gray-500">{order.customer}</span>
                                    </div>
                                    <div>
                                        <span>{order.mode} * </span>
                                        <span>{order.placed} * </span>
                                        <span>{order.total}</span>
                                    </div>
                                </td>
                                <td className={` rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>{order.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    );
}

export default Table;