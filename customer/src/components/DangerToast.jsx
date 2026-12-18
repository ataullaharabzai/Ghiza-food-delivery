
import { useEffect } from "react";
import {  CircleAlert, X } from "lucide-react";

function DangerToast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="
    fixed top-4 left-1/2 -translate-x-1/2
    z-9999
    w-[calc(100%-32px)]
    max-w-100
    flex items-center justify-between gap-3
    rounded-xl bg-rose-50 px-4 py-4
    shadow-lg border border-gray-200
    animate-slide-down
  ">

      <CircleAlert className="text-rose-600" size={20} />

      <p className="text-sm font-medium text-rose-600">
        {message}
      </p>

      <button onClick={onClose}>
        <X size={18} className="text-gray-500" />
      </button>
    </div>
  );
}

export default DangerToast;
