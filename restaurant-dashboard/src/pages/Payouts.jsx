import React, { useState } from 'react'

function Payouts() {
    const [payoutsOrders, setPayoutsOrders] = useState([
        { id: 1, period: "Dec 10 - Dec 16", gross: "AFN 620,000", platformfee: "AFN 124,000", net: "AFN 496,000", status: "Scheduled" },
        { id: 2, period: "Dec 3 - Dec 9", gross: "AFN 580,000", platformfee: "AFN 116,000", net: "AFN 464,000", status: "Paid" },
    ])
    const [nextPayout, setNextPayout] = useState("AFN 0");
    const [loading, setLoading] = useState(false);

    const statusStyles = {
        Paid: "bg-(--ok-bg) text-(--ok)",
        Scheduled: "bg-(--new-bg) text-(--new-color)"
    };

      if (loading) return <p className="p-5 text-sm text-(--muted)">Loading payouts...</p>;
    return (
        <div className='flex flex-col'>
            <div className='flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center bg-(--brand) p-4 sm:p-5 rounded-2xl'>
                <div className='text-(--white)'>
                    <p >NEXT PAYOUT • MONDAY</p>
                    <h1 className='text-3xl font-semibold my-1'>AFN 532,875</h1>
                    <p>Azizi Bank • **** 20394 • 20% platform fee applied</p>
                </div>
                <div>
                    <button className='hidden md:block bg-(--white) py-2 px-3 rounded-full font-medium'>Download statement</button>
                </div>
            </div>
            <div className="hidden md:block my-5 overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                <table className="w-full border-collapse text-left">
                    <thead className="bg-(--bg)">
                        <tr className="text-xs font-semibold uppercase tracking-wide text-(--muted)">
                            <th className="font-inter px-5 py-3.5">PERIOD</th>
                            <th className="font-inter px-5 py-3.5">GROSS</th>
                            <th className="font-inter px-5 py-3.5">PLATFORM FEE</th>
                            <th className="font-inter px-5 py-3.5">NET</th>
                            <th className="font-inter px-5 py-3.5">STATUS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-(--border-color)">
                        {payoutsOrders.map((order) => (
                            <tr key={order.id} className="transition-colors hover:bg-(--bg)">
                                <td className="px-5 py-3 font-semibold">{order.period}</td>
                                <td className="px-5 py-3 font-inter text-(--muted)">{order.gross}</td>
                                <td className="font-inter px-5 py-3 text-sm font-semibold text-(--muted)">{order.platformfee}</td>
                                <td className={`font-inter px-5 py-3 text-sm font-semibold`}><span className={`inline-flex rounded-full  py-3 text-xs font-semibold `}>{order.net}</span>
                                </td>
                                <td className={`flex gap-2 px-5 py-3`} ><span className={`inline-block rounded-full px-3 py-1 text-sm ${statusStyles[order.status]}`}>{order.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* MOBILE */}
            <table className=" md:hidden w-full border-separate border-spacing-y-5 text-left">
                <tbody className=" divide-y divide-(--border-color)">
                    {payoutsOrders.map((order) => (
                        <tr key={order.id} className=" transition-colors hover:bg-(--bg)">
                            <td className="rounded-l-xl border-y border-l border-(--border-color) px-5 py-3">
                                <p className="font-inter text-md font-semibold">{order.period}</p>
                                <p className="font-inter text-sm text-(--muted)">
                                    <span>Gross: </span>{order.gross}<span className=" ml-2">Fee: </span>{order.platformfee}
                                </p>
                                <h2 className="font-inter font-semibold"><span>Net: </span>{order.net}</h2>
                            </td>
                            <td className="rounded-r-xl border-y border-r border-(--border-color) px-5 py-3 text-right"><span className={`inline-block rounded-full px-3 py-1 text-sm ${statusStyles[order.status]}`}>{order.status}</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Payouts