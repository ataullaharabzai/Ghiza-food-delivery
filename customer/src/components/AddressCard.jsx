import { Loader2 } from "lucide-react";

function AddressCard({
  icon,
  title,
  address,
  onEdit,
  isDefault,
  isUpdating,
  onSetDefault,
}) {
  return (
    <div className="border border-(--border) bg-(--surface) py-2.5 px-4 rounded-md flex flex-col items-start gap-2">
      <div className="w-full flex items-center gap-3">
        <div className="bg-(--highlight) text-(--primary) rounded-sm px-3 py-1">
          {icon}
        </div>
        <p className="text-lg font-semibold text-(--text)">{title}</p>
      </div>
      <p className="text-sm text-(--metadata)">{address}</p>
      <div className="w-full flex justify-between items-center mt-3 gap-3">
        <button
          type="button"
          className="text-sm border border-(--border) px-5 py-2 rounded-full w-full "
          onClick={onSetDefault}
          disabled={isDefault || isUpdating}
        >
          <span className="inline-flex items-center justify-center gap-2">
            {isUpdating && <Loader2 size={15} className="animate-spin" />}
            {isUpdating
              ? "Updating..."
              : isDefault
                ? "Default"
                : "Set as default"}
          </span>
        </button>
        <button
          type="button"
          onClick={onEdit}
          className="text-sm border border-(--border) px-5 py-2 rounded-full w-full "
        >
          Edit
        </button>
      </div>
    </div>
  );
}

export default AddressCard;
