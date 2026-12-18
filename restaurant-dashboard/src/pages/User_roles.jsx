import React, { useState } from "react";
import "../App.css";

function Users_roles() {
    const [usersOrders, setUsersOrders] = useState([
        { id: 1, name: "Rafiq Khan", address: "rafiq@example.com", role: "Owner", scop: "All restaurants", status: "active", lastActive: "Just now" },
        { id: 2, name: "Maryam S.", address: "maryam@example.com", role: "Manager", scop: "Herat Kitchen", status: "manager", lastActive: "2 hours ago" },
    ]);
    const [usersCustomerOrders, setUsersCustomerOrders] = useState([
        { id: 1, name: "Ahmad", phone: "+93 700 000 111", orders: 12, spent: "AFN 4,820", status: "active" },
        { id: 2, name: "Sara", phone: "+93 700 000 222", orders: 5, spent: "AFN 1,650", status: "active" },
    ]);
    const [loading, setLoading] = useState(false);

    const [isInviteOpen, setIsInviteOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [inviteError, setInviteError] = useState("");
    const [inviteForm, setInviteForm] = useState({
        name: "",
        address: "",
        role: "",
        scop: "",
        status: "active",
        lastActive: "Just now",
        manage: "Edit",
    });


    function handleInviteChange(e) {
        const { name, value } = e.target;
        if (name === "role") {
            setInviteForm((prev) => ({
                ...prev,
                role: value,
                status: value.toLowerCase(),
            }));
        } else {
            setInviteForm((prev) => ({ ...prev, [name]: value }));
        }
    }

    function handleInviteSubmit(e) {
        e.preventDefault();
        setInviteError("");

        if (!inviteForm.name.trim() || !inviteForm.address.trim() || !inviteForm.scop.trim()) {
            setInviteError("Please fill in name, email/address, and scope.");
            return;
        }

        setSubmitting(true);
        setUsersOrders((prev) => [
            {
                id: Date.now(),
                ...inviteForm,
                name: inviteForm.name.trim(),
                address: inviteForm.address.trim(),
                scop: inviteForm.scop.trim(),
            },
            ...prev,
        ]);
        setInviteForm({
            name: "",
            address: "",
            role: "Staff",
            scop: "",
            status: "staff",
            lastActive: "Just now",
            manage: "Edit",
        });
        setIsInviteOpen(false);
        setSubmitting(false);
    }

    const statusStyles = {
        admin: "bg-(--dark) text-(--white)",
        manager: "bg-amber-100 text-amber-700",
        owner: "bg-(--brand-bg) text-(--brand)",
        staff: "bg-emerald-100 text-emerald-700",
        active: "bg-(--ok-bg) text-(--ok)",
        blocked: "bg-(--danger-bg) text-(--danger)",
    };

    return (
        <>


            {/* DESKTOP */}
            <div className="hidden md:block">
                <div className="grid grid-cols-[2fr_0.3fr] items-center gap-12">
                    <p className="font-inter text-sm text-(--muted)">
                        Roles are granted per restaurant. A person can be an owner at one restaurant and a
                        branch manager at another - the console resolves the union at sign-in
                    </p>
                    <button
                        type="button"
                        onClick={() => setIsInviteOpen(true)}
                        className="cursor-pointer rounded-4xl bg-(--brand) py-2.5 text-sm font-semibold text-(--white)"
                    >
                        + Invite person
                    </button>
                </div>

                {/* STAFF TABLE */}
                <div className="my-5 overflow-hidden rounded-xl border border-(--border-color) bg-(--white) shadow-sm">
                    <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-4">
                        <h2 className="text-base font-semibold text-slate-800">Staff & Roles</h2>
                    </div>
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-slate-50">
                            <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                <th className="font-inter px-5 py-3.5">PERSON</th>
                                <th className="font-inter px-5 py-3.5">ROLE</th>
                                <th className="font-inter px-5 py-3.5">SCOPE</th>
                                <th className="font-inter px-5 py-3.5">LAST ACTIVE</th>
                                <th className="font-inter px-5 py-3.5">MANAGE</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                                        Loading staff...
                                    </td>
                                </tr>
                            ) : usersOrders.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-5 py-6 text-center text-sm text-slate-500">
                                        No staff members found.
                                    </td>
                                </tr>
                            ) : (
                                usersOrders.map((order) => {
                                    const rowId = order._id || order.id;
                                    const badgeKey = (order.status || order.role || "").toLowerCase();
                                    return (
                                        <tr key={rowId} className="transition-colors hover:bg-slate-50">
                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-2">
                                                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-(--brand) font-bold text-(--white)">
                                                        {(order.name || "?").slice(0, 1).toUpperCase()}
                                                    </div>
                                                    <div className="font-inter">
                                                        <h3 className="font-semibold">{order.name}</h3>
                                                        <p className="text-sm">{order.address}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="font-inter p-5">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-sm font-semibold ${statusStyles[badgeKey] || "bg-slate-100 text-slate-700"
                                                        }`}
                                                >
                                                    {order.role}
                                                </span>
                                            </td>
                                            <td className="font-inter px-5 py-5 text-sm font-semibold text-(--muted)">
                                                {order.scop || order.scope}
                                            </td>
                                            <td className="font-inter px-5 py-5 text-sm font-semibold">
                                                {order.lastActive || "—"}
                                            </td>
                                            <td className="cursor-pointer px-5 py-5 text-(--brand)">
                                                {order.manage || "Edit"}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* CUSTOMER & PERMISSIONS */}
                <div className="grid grid-cols-[1.2fr_1fr] items-start gap-5 py-5">
                    <div className="overflow-hidden rounded-xl border border-(--border-color) bg-white shadow-sm">
                        <div className="border-b border-slate-200 px-3 py-4">
                            <h2 className="font-inter text-base text-(--dark)">Customers</h2>
                        </div>
                        <table className="w-full border-collapse text-left">
                            <thead className="bg-(--bg)">
                                <tr className="text-xs font-semibold uppercase tracking-wide text-(--muted)">
                                    <th className="px-3 py-3.5">NAME</th>
                                    <th className="px-3 py-3.5">ORDERS</th>
                                    <th className="px-3 py-3.5">SPENT</th>
                                    <th className="px-3 py-3.5">STATUS</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-(--border-color)">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-3 py-6 text-center text-sm text-slate-500">
                                            Loading customers...
                                        </td>
                                    </tr>
                                ) : usersCustomerOrders.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-3 py-6 text-center text-sm text-slate-500">
                                            No customers found.
                                        </td>
                                    </tr>
                                ) : (
                                    usersCustomerOrders.map((order) => {
                                        const rowId = order._id || order.id;
                                        const badgeKey = (order.status || "").toLowerCase();
                                        return (
                                            <tr key={rowId} className="transition-colors hover:bg-slate-50">
                                                <td className="px-3 py-4">
                                                    <h3 className="font-inter font-semibold">{order.name}</h3>
                                                    <p className="text-sm text-(--muted)">{order.phone}</p>
                                                </td>
                                                <td className="px-3 py-4 text-sm">{order.orders}</td>
                                                <td className="px-3 py-4 text-sm">{order.spent}</td>
                                                <td className="px-3 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[badgeKey] || "bg-slate-100 text-slate-700"
                                                            }`}
                                                    >
                                                        {order.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-(--border-color) bg-white shadow-sm">
                        <div className="border-b border-slate-200 px-4 py-4">
                            <h2 className="font-inter text-base text-(--dark)">Role permissions</h2>
                        </div>
                        <div className="divide-y divide-(--border-color)">
                            {[
                                ["Owner", "Full restaurant access"],
                                ["Branch manager", "Orders, menu and reports"],
                                ["Staff", "Assigned operational tasks"],
                            ].map(([role, permission]) => (
                                <div key={role} className="flex items-center justify-between px-4 py-4">
                                    <span className="text-sm font-semibold">{role}</span>
                                    <span className="text-sm text-(--muted)">{permission}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* MOBILE */}
            <div className="md:hidden">
                <div className="grid grid-cols-[1fr_0.5fr] items-center">
                    <p className="font-inter text-sm text-(--muted)">STAFF</p>
                    <button
                        type="button"
                        onClick={() => setIsInviteOpen(true)}
                        className="rounded-4xl bg-(--brand-soft) py-1.5 font-semibold text-(--brand)"
                    >
                        + Invite
                    </button>
                </div>

                <div className="my-4 overflow-hidden rounded-xl border border-(--border-color) bg-(--white)">
                    {loading ? (
                        <p className="px-4 py-6 text-center text-sm text-slate-500">Loading staff...</p>
                    ) : usersOrders.length === 0 ? (
                        <p className="px-4 py-6 text-center text-sm text-slate-500">No staff members found.</p>
                    ) : (
                        usersOrders.map((order) => {
                            const rowId = order._id || order.id;
                            const badgeKey = (order.status || order.role || "").toLowerCase();
                            return (
                                <div
                                    key={rowId}
                                    className="flex items-center justify-between px-4 py-4 even:border-t even:border-(--border-color)"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-(--brand) font-bold text-(--white)">
                                            {(order.name || "?").slice(0, 1).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{order.name}</h3>
                                            <span className="text-sm text-(--muted)">
                                                {order.scop || order.scope} • {order.lastActive || "—"}
                                            </span>
                                        </div>
                                    </div>
                                    <span
                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[badgeKey] || "bg-slate-100 text-slate-700"
                                            }`}
                                    >
                                        {order.role}
                                    </span>
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="space-y-2">
                    {loading ? (
                        <p className="rounded-lg bg-white px-4 py-6 text-center text-sm text-slate-500">
                            Loading customers...
                        </p>
                    ) : usersCustomerOrders.length === 0 ? (
                        <p className="rounded-lg bg-white px-4 py-6 text-center text-sm text-slate-500">
                            No customers found.
                        </p>
                    ) : (
                        usersCustomerOrders.map((order) => {
                            const rowId = order._id || order.id;
                            const badgeKey = (order.status || "").toLowerCase();
                            return (
                                <div
                                    key={rowId}
                                    className="flex items-center justify-between rounded-lg bg-white px-4 py-4"
                                >
                                    <div>
                                        <h3 className="font-semibold">{order.name}</h3>
                                        <span className="text-sm text-(--muted)">
                                            {order.orders} orders • {order.spent}
                                        </span>
                                    </div>
                                    <span
                                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[badgeKey] || "bg-slate-100 text-slate-700"
                                            }`}
                                    >
                                        {order.status}
                                    </span>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* INVITE STAFF MODAL */}
            {isInviteOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="invite-staff-title"
                >
                    <form
                        onSubmit={handleInviteSubmit}
                        className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <h2 id="invite-staff-title" className="text-base font-semibold text-slate-800">
                                Invite Staff Member
                            </h2>
                            <button
                                type="button"
                                onClick={() => setIsInviteOpen(false)}
                                className="text-sm font-semibold text-slate-500 hover:text-slate-800"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <label className="block text-xs font-semibold text-slate-500">
                                Full Name
                                <input
                                    name="name"
                                    value={inviteForm.name}
                                    onChange={handleInviteChange}
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-(--brand)"
                                />
                            </label>
                            <label className="block text-xs font-semibold text-slate-500">
                                Email
                                <input
                                    name="address"
                                    value={inviteForm.address}
                                    onChange={handleInviteChange}
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-(--brand)"
                                />
                            </label>
                            <label className="block text-xs font-semibold text-slate-500">
                                Role
                                <select
                                    name="role"
                                    value={inviteForm.role}
                                    onChange={handleInviteChange}
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-(--brand)"
                                >
                                    <option value="admin">Admin</option>
                                    <option value="owner">Owner</option>
                                    <option value="branch_manager">Manager</option> {/* Match your schema's exact string */}
                                    <option value="staff">Staff</option>
                                </select>

                            </label>
                            <label className="block text-xs font-semibold text-slate-500">
                                Scope / Branch
                                <input
                                    name="scop"
                                    value={inviteForm.scop}
                                    onChange={handleInviteChange}
                                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-800 outline-none focus:border-(--brand)"
                                />
                            </label>
                        </div>

                        {inviteError && (
                            <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                                {inviteError}
                            </p>
                        )}

                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setIsInviteOpen(false)}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-(--brand) px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting ? "Inviting..." : "Send Invite"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </>
    );
}

export default Users_roles;