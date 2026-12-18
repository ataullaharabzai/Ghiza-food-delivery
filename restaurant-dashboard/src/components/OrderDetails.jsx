import React, { useState } from 'react'
import { FaArrowCircleRight } from "react-icons/fa";
import { useLocation, useNavigate } from 'react-router-dom'

function OrderCard() {

  const location = useLocation();
  const navigate = useNavigate();
  const [order, setOrder] = useState(location.state?.order);

  function handleAccept() {

    const updatedOrder = {...order, status: "Accepted"};

    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    savedOrders.push(updatedOrder);

    localStorage.setItem("orders", JSON.stringify(savedOrders));

    setOrder(updatedOrder);

  }

  if (!order) {
    <h1>Record Not Found!</h1>
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-2 ">
        <button
          onClick={() => navigate("/orders")}
          className="text-sm rounded-lg bg-(--brand) px-2 py-2 text-(--white) rotate-180"
        ><FaArrowCircleRight /></button>
        <h1 className="text-2xl font-bold font-inter">Order Details</h1>


      </div>

      <div className="overflow-x-auto rounded-xl border border-(--border-color)">
        <table className="w-full text-left">
          <thead className="bg-(--bg)">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Items</th>
            </tr>
          </thead>

          <tbody>
            {Object.entries(order).map(([name, value]) => (
              <tr key={name} className="border-t border-gray-200">
                <td className="px-6 py-4 font-medium text-gray-600">
                  {name}
                </td>

                <td className="px-6 py-4 text-gray-900">
                  {value}
                </td>
              </tr>
            ))}

            <tr>
              <td colSpan={2} className="px-5 py-4">
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrderCard