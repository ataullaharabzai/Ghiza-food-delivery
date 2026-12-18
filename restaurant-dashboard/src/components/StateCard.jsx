import React from 'react'
import "../App.css"
function StateCard({title, amount, percentage, className, percentageColor}) {

    const isPositive = percentage?.toString().startsWith("+");

    const badgeClass = isPositive ? percentageColor  || "text-(--ok)"
    : percentageColor || "text-(--danger)";
    
  return (
    <div>
        <div className={`flex flex-col justify-start bg-white shadow shadow-gray-300 border border-gray-300 py-5 px-2 rounded-lg hover:border-sky-500 transition-all ${className}`}>
          <span className='text-sm font-medium text-(--muted)'>{title}</span>
          <h1 className='text-2xl font-bold'>{amount}</h1>
          <span className= {`text-sm font-medium ${badgeClass} `}>{percentage}</span>
        </div>
    </div>
  )
}

export default StateCard;