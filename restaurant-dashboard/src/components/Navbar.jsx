import React from 'react'
import "../App.css"
import { useNavigate } from 'react-router-dom'
function Navbar({title}) {
  const nevigate = useNavigate()
  console.log(title)
  return (
    <>
    <nav className='hidden md:flex h-20 px-4 bg-(--white) justify-between items-center '>
      <div className='flex flex-wrap gap-2 items-center'>
        <h1 className='font-bold text-xl'>{title}</h1>
        <h2 className='text-md   bg-(--dark) text-(--white) rounded-xl px-2'>super admin</h2>
      </div>
      <div className='flex justify-between items-center gap-4 '>
        <input className=' hidden md:block w-60 py-1.5 px-2 border border-(--border-color) rounded-md outline-0 bg-(--bg) ' type="text" placeholder='Search orders or customers' />
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-(--warn) text-(--white) font-bold cursor-pointer" onClick={()=> nevigate("/profile")}>RK</button>
      </div>
    </nav>

    {/* MOBILE  */}
     <nav className='flex md:hidden h-16 px-3 bg-(--white) justify-between items-center '>
      <div className='flex flex-col flex-wrap  text-justify'>
        <p className='text-(--muted) text-sm'>All 55 restaurants</p>
        <h1 className='font-bold text-lg'>{title}</h1>
      </div>
      <div className='flex justify-between items-center gap-4 '>
        <input className=' hidden md:block w-60 py-1.5 px-2 border border-gray-200 rounded-md outline-0 bg-gray-50 ' type="text" placeholder='Search orders or customers' />
        <h2 className='text-xs font-bold bg-(--dark) text-(--bg) rounded-2xl py-1 px-2'>super admin</h2>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-(--warn) text-(--white) font-bold cursor-pointer" onClick={() => nevigate("/profile")}>RK</button>
      </div>
    </nav>
    </>
    
  )
}

export default Navbar