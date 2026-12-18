import React, { useState } from "react";
import "../index.css";
import "../App.css";
import { useNavigate } from "react-router-dom";
function Orders() {
  const [orders, setOrders] = useState([
    {
      _id: "order-1",
      orderCode: "#SF-5454",
      customer: "Ahmad",
      item: "Chapli Kabab",
      desc: "Extra sauce",
      payment: "HesabPay",
      total: 420,
      status: "Accepted",
      createdAt: new Date().toISOString(),
    },
  ]);
  const [status, setStatus] = useState("pending");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const [currentOrder] = useState({
    orderCode: "#SF-5455",
    customer: "Khan",
    phone: "+93789828490",
    address: "Delivery Lane-3 Kot-e-Sungi",
    item: "1. Chapli Kabab",
    desc: "No Salad",
    payment: "HesabPay",
    total: 250,
  });

  const handleAccept = () => {
    setIsLoading(true);
    setOrders((prevOrders) => [
      { ...currentOrder, _id: "order-current", status: "Accepted", createdAt: new Date().toISOString() },
      ...prevOrders,
    ]);
    setStatus("accepted");
    setIsLoading(false);
  };

  const handleRejectAndRefund = () => {
    setIsLoading(true);
    setOrders((prevOrders) => [
      { ...currentOrder, _id: "order-current", status: "Refunded", createdAt: new Date().toISOString() },
      ...prevOrders,
    ]);
    setStatus("rejected");
    setIsLoading(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 items-start justify-start">
      {/* LEFT SIDE: Orders Table from Database */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 my-5 px-3">
          <span className="bg-(--warn) text-(--bg) py-1 px-2 rounded-2xl font-semibold">
            Orders • {orders.length}
          </span>
        </div>
        <div>
          <table className="w-full border-collapse text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3.5">ORDER</th>
                <th className="px-5 py-3.5">CUSTOMER & ITEMS</th>
                <th className="px-5 py-3.5">PAYMENT</th>
                <th className="px-5 py-3.5">TOTAL</th>
                <th className="px-5 py-3.5">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr
                  key={order._id || order.orderCode}
                  onClick={() =>
                    navigate("/order-details", { state: { order } })
                  }
                  className="transition-colors hover:bg-slate-50 cursor-pointer"
                >
                  <td className="px-5 py-4 text-sm font-semibold text-teal-700">
                    {order.orderCode} <br />
                    <span className="text-xs text-slate-400">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "Just now"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-800">
                    {order.customer} <br />
                    <span className="text-(--muted)">{order.item} </span>
                    <span className="text-(--muted)">({order.desc})</span>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-600">
                    {order.payment}
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-slate-500">
                    AFN {order.total}
                  </td>
                  <td
                    className="px-5 py-4 cursor-pointer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1.5 text-xs font-semibold text-white ${
                        order.status === "Refunded"
                          ? "bg-red-500"
                          : "bg-(--ok) bg-emerald-600"
                      }`}
                    >
                      {order.status || "Accepted"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RIGHT SIDE: Active Order Card */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800">
            {currentOrder.orderCode}
            <span className="rounded-full bg-sky-100 px-2 py-1 text-xs font-medium text-sky-700">
              New
            </span>
          </h3>
          <span className="mt-1 block text-sm text-slate-600">
            {currentOrder.item}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Total • {currentOrder.payment}
          </span>
          <h3 className="text-lg font-bold text-slate-800">
            AFN {currentOrder.total}
          </h3>
        </div>

        <div className="flex flex-col gap-1 border-y border-(--border-color) py-2">
          <span className="text-xs font-semibold text-slate-500">CUSTOMER</span>
          <strong className="text-md font-bold">{currentOrder.customer}</strong>
          <span className="text-sm text-(--muted)">{currentOrder.phone}</span>
          <span className="text-sm text-(--muted)">{currentOrder.address}</span>
        </div>

        <p className="inline-block text-sm">
          <span>{currentOrder.desc}</span>
        </p>

        <div className="flex flex-col gap-2">
          {status === "pending" ? (
            <>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleAccept}
                className="accept w-full rounded-lg bg-(--brand) px-4 py-2.5 text-sm font-semibold text-white hover:bg-(--brand-hover) disabled:opacity-50"
              >
                {isLoading ? "Processing..." : "Accept"}
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={handleRejectAndRefund}
                className="w-full rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
              >
                {isLoading ? "Processing..." : "Reject and refund"}
              </button>
            </>
          ) : (
            <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center text-sm font-medium text-slate-700">
              {status === "accepted"
                ? "Order accepted — ready to prepare."
                : `Order rejected and AFN ${currentOrder.total} refund initiated.`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;
