import React from 'react'
import "../App.css"
import StateCard from '../components/StateCard';
import DayCard from '../components/DayCard';
import Avialability from '../components/Avialability';
import Table from '../components/Table';
function Dashboard() {
  return (
    <div className=''>
      {/* CARDS STATE */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4'>
        <StateCard title={`Order today`} amount={`4644`} percentage={`-3% vs yesterdaya`} className={``} />
        <StateCard title={`CMV this week`} amount={`AFN 3,902`} percentage={`+20%`} />
        <StateCard  title={`Live restaurants`} amount={`111`} percentage={`2 awaiting approval`} />
        <StateCard title={`Registered customers`} amount={`271`} percentage={`+13% this week`} />
      </div>
      {/* ORDERS PER DAY  */}
      <div className='grid grid-cols-1 gap-5 md:grid-cols-[2fr_1.25fr] my-6'>
        <div className='rounded-2xl bg-white p-4 sm:p-6 shadow-sm'>
          <span className='font-medium'>Orders per day</span>
          <div className="mt-4 grid grid-cols-7 items-end gap-2 sm:gap-4 lg:gap-6">
            <DayCard day = "Mon" className="h-20 w-full p-3 bg-blue-300" />
            <DayCard day = "Tue" className="h-24 w-full p-3 bg-blue-300" />
            <DayCard day = "Wed" className="h-28 w-full p-3 bg-blue-300" />
            <DayCard day = "Thu" className="h-32 w-full p-3 bg-blue-300" />
            <DayCard day = "Fri" className="h-40 w-full p-3 bg-blue-700" />
            <DayCard day = "Sat" className="h-24 w-full p-3 bg-blue-300" />
            <DayCard day = "Sun" className="h-28 w-full p-3 bg-blue-300" />
          </div>
        </div>
        <Avialability/>
      </div>
      {/* REVIEW BUTTON  */}
      <div className='flex justify-between items-center py-5 px-4 bg-(--review-queue-bg) rounded-2xl'>
        <div className='text-(--review-queue-color) '>
          <h1 className='font-bold text-wrap'>2 restaurants are awaiting approval</h1>
          <p className='font-normal'><span className='hidden md:block'>Document submited-verify the licence and bank details before going live. </span><span className='block md:hidden'>verify the licence and bank details</span> </p>
        </div>
        <button className='bg-(--dark) text-(--bg) rounded-3xl py-2 px-3 text-sm font-medium flex items-center gap-2'>Reveiw <span className='hidden md:block'>queue</span></button>
      </div>
      <div>
        <Table/>
      </div>
    </div>
  )
}

export default Dashboard;