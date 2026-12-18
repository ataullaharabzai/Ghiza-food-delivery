import { Plus } from "lucide-react";

function Transaction({ id, date, amount }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-(--border) bg-(--surface) px-4 py-5 last:border-b-0 sm:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--highlight) text-(--primary)">
          <Plus size={22} strokeWidth={2} />
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-(--text)">{id}</h3>
          <p className="text-sm text-(--metadata)">{date}</p>
        </div>
      </div>

      <p className="shrink-0 font-medium text-(--text)">+AFN {amount}</p>
    </div>
  );
}

export default Transaction;
