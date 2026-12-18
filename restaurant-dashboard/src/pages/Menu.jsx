import React, { useState } from 'react';
import "../App.css";
import SwitchButton from "../components/SwitchButton";
import { RxCross2 } from "react-icons/rx";

function Menu() {
  const [add, setAdd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState([
    { id: 1, section: "Main course", itemName: "Chapli Kabab", desc: "Traditional beef kebab", price: 250, status: "Available" },
    { id: 2, section: "Sides", itemName: "Fresh Salad", desc: "Seasonal vegetables", price: 80, status: "Available" },
  ]);
  const [formData, setFormData] = useState({
    section: "",
    itemName: "",
    desc: "",
    price: "",
    status: "Available",
    inStock: true
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleToggle(id, isChecked) {
    setUserData((prev) =>
      prev.map((item) =>
        (item.id || item._id) === id
          ? { ...item, status: isChecked ? "Available" : "Unavailable" }
          : item
      )
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.section.trim() ||
      !formData.itemName.trim() ||
      !formData.desc.trim() ||
      !formData.price.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setUserData((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
        inStock: formData.status === "Available",
      },
    ]);
    setFormData({ section: "", itemName: "", desc: "", price: "", status: "Available", inStock: true });
    setAdd(false);
  }


  return (
    <div className=''>
      <div className='flex justify-between items-center'>
        <p className='text-sm md:text-lg'>Changes go live in the customer app immediately.</p>
        <button className='hidden md:block p-2 bg-(--warn) text-(--white) rounded-4xl font-semibold cursor-pointer' onClick={() => setAdd(true)} >+ Add item</button>
        <button className='block md:hidden py-1 px-2  bg-(--warn) text-(--white) rounded-full text-sm cursor-pointer' onClick={() => setAdd(true)}>+ Add</button>
      </div>

      {/* DESKTOP */}
      <div className='hidden sm:block'>
        <table className='w-full text-left border-collapse bg-(--white) my-5 overflow-hidden rounded-2xl'>
          <thead className='bg-(--bg)'>
            <tr className='text-xs font-semibold uppercase tracking-wide text-slate-500'>
              <th className='px-5 py-3.5'>SECTION</th>
              <th className='px-5 py-3.5'>ITEM</th>
              <th className='px-5 py-3.5'>PRICE</th>
              <th className='px-5 py-3.5'>STATUS</th>
              <th className='px-5 py-3.5'>IN STOCK</th>
            </tr>
          </thead>
          <tbody className='divide-y divide-(--bg)'>
            {
              userData.map((item, index) => (
                <tr key={item.id || index} className="transition-colors hover:bg-(--bg)">
                  <td className=' px-5 py-4 text-sm font-semibold text-teal-700'>{item.section}</td>

                  <td className=' px-5 py-4 text-sm font-medium text-slate-800'>{item.itemName}<br />{item.desc}.</td>
                  <td className=' px-5 py-4 text-sm font-medium text-slate-800'>AFG {item.price}</td>
                  <td className={`px-5 py-4 text-sm font-medium  ${item.status === "Available" ? "text-(--ok)" : "text-(--danger)"}`}>
                    {item.status}
                  </td>
                  <td className="px-5 py-4">
                    <SwitchButton
                      checked={item.status === "Available"}
                      onChange={(isChecked) => handleToggle(item.id || item._id, isChecked)}
                    />


                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE */}
      <div className='block sm:hidden'>
        <table className='w-full text-left border-collapse bg-(--white) my-5 rounded-lg'>
          <tbody className='divide-y divide-slate-100'>
            {userData.map((item, index) => {
              return (
                <tr key={item.id || index} className="transition-colors hover:bg-slate-50">
                  <td className='flex justify-between items-center px-5 py-4'>
                    <div>
                      {/* FIXED: Changed item.item to item.itemName */}
                      <h1>{item.itemName}</h1>
                      <span className={`text-(--muted)`}>{item.section} • </span><span className={`${item.status === "Available" ? "text-(--ok)" : "text-(--danger)"}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className='flex justify-between items-center gap-2'>
                      <h1 className='font-bold'>AFG {item.price}</h1>
                      <SwitchButton
                      checked={item.status === "Available"}
                      onChange={(isChecked) => handleToggle(item.id || item._id, isChecked)}
                    />
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ADD ITEMS  */}
      <div
        className={`fixed inset-0 z-50 items-start justify-center overflow-y-auto bg-gray-500/50 p-4 ${add ? "flex" : "hidden"
          }`}
      >
        <form
          onSubmit={handleSubmit}
          className="my-auto w-full max-w-md rounded-xl bg-white p-5 shadow-xl sm:mt-10 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between sm:mb-6">
            <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
              Add New Item
            </h2>

            <button
              type="button"
              onClick={() => setAdd(false)}
              className="rounded-full bg-(--danger-bg) p-1 text-xl text-(--danger) transition hover:scale-110 sm:text-2xl"
            >
              <RxCross2 />
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:gap-4">
            <input
              type="text"
              placeholder="SECTION NAME"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-(--brand) sm:px-4 sm:py-3 sm:text-base"
              onChange={handleChange}
              name="section"
              value={formData.section}
            />

            {/* FIXED: Changed name="item" & value={formData.item} to itemName */}
            <input
              type="text"
              placeholder="ITEM NAME"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-(--brand) sm:px-4 sm:py-3 sm:text-base"
              onChange={handleChange}
              name="itemName"
              value={formData.itemName}
            />

            <textarea
              name="desc"
              rows={3}
              placeholder="DESCRIPTION"
              className="w-full rounded-lg border border-(--border-color) p-3 text-sm outline-none focus:border-(--brand)"
              onChange={handleChange}
              value={formData.desc}
            ></textarea>

            <input
              type="number"
              placeholder="PRICE (AFG)"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none focus:border-(--brand) sm:px-4 sm:py-3 sm:text-base"
              onChange={handleChange}
              name="price"
              value={formData.price}
            />
          </div>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="my-3 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm outline-none sm:px-4 sm:py-3 sm:text-base"
          >
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-(--brand) py-2.5 font-semibold text-white transition hover:opacity-90 sm:mt-6 sm:py-3"
          >
            Add Item
          </button>
        </form>
      </div>
    </div>
  )
}

export default Menu;
