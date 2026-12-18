
import { useEffect } from "react";
import { AlertCircle, CheckCircle, X } from "lucide-react";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const isError = type === "error";

  return (
    <div className={`
    fixed top-4 left-1/2 -translate-x-1/2
    z-9999
    w-[calc(100%-32px)]
    max-w-100
    flex items-center justify-between gap-3
    rounded-xl px-4 py-4
    shadow-lg border border-gray-200
    animate-slide-down
    ${isError ? "bg-red-50" : "bg-green-50"}
  `}>

      {isError ? (
        <AlertCircle className="shrink-0 text-red-600" size={20} />
      ) : (
        <CheckCircle className="shrink-0 text-green-600" size={20} />
      )}

      <p className={`text-sm font-medium ${isError ? "text-red-600" : "text-green-600"}`}>
        {message}
      </p>

      <button type="button" onClick={onClose} aria-label="Close notification">
        <X size={18} className="text-gray-500" />
      </button>
    </div>
  );
}

export default Toast;
