import React from 'react'
import SwitchButton from "../components/SwitchButton";


function Avialability() {
    return (
        <div className=' rounded-[20px] bg-white p-7.5 shadow-[0.5px_0.5px_2px_black]'>
            <h1 className='hidden md:block font-bold my-2'>Avialability</h1>
            <div className='flex justify-between items-center'>
                <div>
                    <div>
                        <h1 className='font-bold'>Pause new orders</h1>
                        <span className='text-gray-600 font-medium'>Accepting new orders</span>
                    </div>
                </div>
                <SwitchButton />
            </div>
            <p className='hidden md:block border-t border-gray-300 text-gray-500 my-4 py-2 font-medium'>Today's hours are 11:00 - 23:00. Pausing hides the kitchen in the app immediately and any order in the queue is unaffected.</p>
        </div>
    )
}

export default Avialability