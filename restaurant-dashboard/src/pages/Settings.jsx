
import { useState } from "react";
import SwitchButton from "../components/SwitchButton";

export default function Settings() {
    const [days, setDays] = useState([
        { day: "Monday", hours: "8:00 AM - 10:00 PM" },
        { day: "Tuesday", hours: "8:00 AM - 10:00 PM" },
        { day: "Wednesday", hours: "8:00 AM - 10:00 PM" },
        { day: "Thursday", hours: "8:00 AM - 10:00 PM" },
        { day: "Friday", hours: "8:00 AM - 11:00 PM" },
        { day: "Saturday", hours: "9:00 AM - 11:00 PM" },
        { day: "Sunday", hours: "9:00 AM - 10:00 PM" },
    ]);
    const [saved, setSaved] = useState(false);
     const [restaurant, setRestaurant] = useState({
        name: "Kowata Kabab House",
        address: "Street 15, Share-e-Naw, Kabul",
        prepTime: "25 - 35 min",
        minimumOrder: " 200",
    });


    const updateField = (field, value) => {
        setRestaurant({ ...restaurant, [field]: value });
        setSaved(false);
    };

    return (

        <div className="min-w-0 md:flex-col">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <section className="rounded-xl border border-(--border-color) bg-(--white) p-4">
                    <h2 className="mb-3 text-sm font-medium">Restaurant profile</h2>
                    <div className="relative mb-3 flex h-20 items-end rounded-lg bg-linear-to-r from-sky-700 to-sky-900 p-2">
                        <label className="cursor-pointer rounded-full bg-white px-3 py-1 text-xs">Replace cover photo<input type="file" accept="image/*" className="hidden" /></label>
                    </div>
                    <div className="space-y-3">
                        <div>
                            <label className="mb-1 block text-xs text-gray-400">NAME</label>
                            <input value={restaurant.name} onChange={(e) => updateField("name", e.target.value)} className="w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm outline-none focus:border-sky-600"
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs text-gray-400">ADDRESS</label>
                            <input value={restaurant.address} onChange={(e) => updateField("address", e.target.value)} className="w-full rounded-lg border bg-gray-50 px-3 py-2 text-sm outline-none focus:border-sky-600"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs text-gray-400">PREP TIME</label>
                                <input value={restaurant.prepTime} onChange={(e) => updateField("prepTime", e.target.value)} className="w-full min-w-0 rounded-lg border bg-gray-50 px-3 py-2 text-sm outline-none focus:border-sky-600"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs text-gray-400">MINIMUM ORDER</label>
                                <input value={restaurant.minimumOrder} onChange={(e) => updateField("minimumOrder", e.target.value)} className={`w-full min-w-0 rounded-lg border bg-(--bg) px-3 py-2 text-sm outline-none focus:border-sky-600 `} />
                            </div>
                        </div>
                        <button onClick={() => setSaved(true)} className="w-full rounded-full bg-sky-800 py-3 text-sm font-medium text-white hover:bg-sky-900"> {saved ? "Changes saved" : "Save changes"}
                        </button>
                    </div>
                </section>
                <section className="h-fit rounded-xl border border-(--border-color) bg-(--white) p-4">
                    <h2 className="mb-3 text-sm font-medium">Opening hours</h2>
                    <div className="divide-y divide-(--border-color)">
                        {days.map((item, index) => (
                            <div key={index} className="flex items-center justify-between gap-3 py-3">
                                <span className="text-sm">{item.day}</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-(--muted)">{item.hours}
                                    </span>
                                    <SwitchButton />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
