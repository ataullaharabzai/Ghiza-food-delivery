export default function OrderCard({ order }) {
  const isActive = order.status === "On the way";

  return (
    <div
      className={`w-full rounded-md border bg-(--surface) p-4 sm:p-4 ${
        isActive ? "border-2 border-(--primary)" : "border-(--border)"
      }`}
    >
      <div className="w-full flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(--highlight) text-xl font-bold text-(--primary)">
            {order.restaurant.charAt(0)}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold text-(--text) sm:text-xl">
              {order.restaurant}
            </h2>

            <p className="text-sm text-(--metadata) sm:text-sm">
              {order.date} · {order.orderNumber}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1.5 text-xs font-semibold sm:px-4 sm:text-xs ${
            order.status === "On the way"
              ? "bg-(--highlight) text-(--primary-hover)"
              : order.status === "Delivered"
                ? "bg-(--color-success-bg) text-(--color-success)"
                : "bg-(--color-danger-bg) text-(--color-danger)"
          }`}
        >
          {order.status}
        </span>
      </div>

      <p className="mt-3 text-base leading-relaxed text-(--metadata) sm:text-sm">
        {order.items}
      </p>

      <div className="my-3 border-t border-(--border)" />

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm text-(--metadata)">
            {order.status === "Cancelled" ? (<span className="text-sky-500">Refunded</span>) : "Total"}
          </p>

          <p
            className={`text-xl font-bold ${
              order.status === "Cancelled"
                ? "text-(--metadata) line-through"
                : "text-(--text)"
            }`}
          >
            ${order.total.toFixed(2)}
          </p>
        </div>

        <button
          className={`rounded-xl px-3 py-2 text-sm font-semibold transition sm:px-6 sm:text-xs ${
            isActive
              ? "bg-(--primary) text-(--surface) hover:bg-(--primary-hover)"
              : "border-2 border-(--border) bg-(--surface) text-(--text) hover:bg-[#ffedd2]"
          }`}
        >
          {isActive ? "Track order" : "Reorder"}
        </button>
      </div>
    </div>
  );
}
