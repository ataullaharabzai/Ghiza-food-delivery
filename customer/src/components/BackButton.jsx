import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function BackButton({ fallback = "/home", className = "" }) {
  const navigate = useNavigate();

  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  }

  return (
    <button
      type="button"
      aria-label="Go back"
      onClick={handleBack}
      className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-(--highlight) text-(--primary) transition hover:opacity-80 ${className}`}
    >
      <ArrowLeft size={20} />
    </button>
  );
}

export default BackButton;
