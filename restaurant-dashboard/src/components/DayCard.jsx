import React from 'react'

function DayCard({ className = "", day }) {
  return (
    <>
    <div className={`relative rounded-lg ${className}`}>
       <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-sm font-medium text-slate-600">{day}</span>
    </div>
    </>
  );
}

export default DayCard;