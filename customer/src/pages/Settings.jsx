import { useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronRight,
  CircleCheck,
  CreditCard,
  Headset,
  KeyRound,
  Loader2,
  LogOut,
  MapPin,
  OctagonAlert,
  ScrollText,
  Trash,
  UserRound,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "../contexts/AuthContext";
import Toast from "../components/Toast";

const userSettings = [
  {
    icon: <UserRound />,
    title: "Profile",
    description: "Ataullah Arabzai",
    path: "/profile",
  },
  {
    icon: <KeyRound />,
    title: "Set new password",
    description: "Update your account password",
    path: "/change-password",
  },
  {
    icon: <Wallet />,
    title: "Wallet & codes",
    description: "AFN 1,250 · 2 codes",
    path: "/wallet",
  },
  {
    icon: <Bell />,
    title: "Notifications",
    description: "Order updates, offers",
    path: "/notifications",
  },
];

function Settings() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("English");
  const [loadingAction, setLoadingAction] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const { currentUser } = useAuth();
  const activeUser = currentUser;

  // Logout User Account
  const logoutUser = async () => {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/auth/logout`,
      {},
      { withCredentials: true },
    );
  };

  const handleLogout = async () => {
    setLoadingAction("logout");
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      console.error(
        "Failed to logout user",
        error.response?.data?.message || error.message,
      );
    } finally {
      setLoadingAction(null);
    }
  };

  // Delete User Account
  const deleteAccount = async () => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/auth/delete-account`, {
      withCredentials: true,
    });
    setShowToast(true);
  };

  const handleDeleteAccount = async () => {
    setLoadingAction("delete");
    try {
      await deleteAccount();
      navigate("/login");
    } catch (error) {
      console.error(
        "Failed to delete account",
        error.response?.data?.message || error.message,
      );
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <main className="min-h-screen bg-(--bg) text-(--text) pb-15">
      <div className="mx-auto max-w-full space-y-2.5 pb-6">
        <header className="rounded-2xl px-4 pb-2 pt-1">
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="flex size-25 border-3 border-(--primary) shrink-0 items-center justify-center rounded-full bg-(--primary) text-xl font-semibold text-(--surface)">
              <img
                loading="lazy"
                src={currentUser?.avatar}
                alt={currentUser?.name || "User"}
                className="size-full object-cover rounded-full"
              />
            </div>

            <div className="min-w-0 flex flex-col items-center justify-center">
              <h2 className="text-xl font-semibold flex items-center justify-center gap-1">
                {activeUser?.name}
                <div className="rounded-full flex items-center justify-center">
                  <CircleCheck className="size-6 text-white fill-green-600" />
                </div>
              </h2>
              <p className="text-sm text-(--metadata)">{activeUser?.phone}</p>
            </div>
          </div>
        </header>

        <h1 className="text-md font-semibold px-3 mt-6 py-">
          Account settings
        </h1>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 overflow-hidden rounded-xl px-2">
          {userSettings.map((item, index) => (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`flex w-full items-center gap-2.5 px-2 py-3 text-left transition hover:bg-(--highlight) ${
                index !== userSettings.length - 1
                  ? "border hover:border-(--primary) border-(--border) md:border rounded-sm"
                  : ""
              }`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg w-10 h-10 bg-(--highlight) text-[10px] font-semibold text-(--primary) p-3">
                {item.icon}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{item.title}</span>
                <span className="mt-0.5 block text-[10px] text-(--metadata)">
                  {item.description}
                </span>
              </span>

              <ChevronRight size={19} className="shrink-0 text-(--metadata)" />
            </button>
          ))}
        </section>

        <section className="rounded-xl bg-(--surface) p-3">
          <h2 className="mb-2 text-[9px] font-medium uppercase tracking-wide text-(--metadata)">
            Language
          </h2>

          <div className="flex rounded-full bg-(--highlight) p-0.5">
            <button
              type="button"
              onClick={() => setLanguage("English")}
              aria-pressed={language === "English"}
              className={`flex-1 rounded-full py-3 text-[10px] transition ${
                language === "English"
                  ? "bg-(--primary) text-(--surface) shadow-sm"
                  : "text-(--metadata)"
              }`}
            >
              English
            </button>

            <button
              type="button"
              onClick={() => setLanguage("دری")}
              aria-pressed={language === "دری"}
              className={`flex-1 rounded-full py-3 text-[10px] transition ${
                language === "دری"
                  ? "bg-(--primary) text-(--surface) shadow-sm"
                  : "text-(--metadata)"
              }`}
            >
              دری
            </button>
          </div>
        </section>

        <button
          type="button"
          onClick={() => navigate("/address")}
          className="flex w-full items-center gap-3 rounded-xl bg-(--surface) p-3 text-left transition hover:bg-[#f8fafc]"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg w-10 h-10 bg-(--highlight) text-sm text-(--primary)">
            <span aria-hidden="true">
              <MapPin size={15} />
            </span>
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-xs font-medium">
              Select your address
            </span>
            <span className="mt-0.5 block text-[10px] text-(--metadata)">
              Choose where you want your food delivered
            </span>
          </span>

          <ChevronRight size={19} className="shrink-0 text-(--metadata)" />
        </button>

        <p className="ml-5 mt-7 text-md text-(--color-danger) flex items-center gap-2">
          {" "}
          <OctagonAlert size={22} className="" /> Danger Zone
        </p>
        <div className="px-6 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-sm m-4">
          <button
            type="button"
            onClick={handleLogout}
            disabled={loadingAction !== null}
            aria-busy={loadingAction === "logout"}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-(--border) px-4 py-3 font-medium text-(--text) hover:bg-(--highlight) transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loadingAction === "logout" ? (
              <Loader2 size={22} className="animate-spin text-(--primary)" />
            ) : (
              <LogOut size={22} />
            )}
            {loadingAction === "logout" ? "Logging Out..." : "Log Out"}
          </button>
          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={loadingAction !== null}
            aria-busy={loadingAction === "delete"}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-red-500/40 px-4 py-3 font-medium text-red-600 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loadingAction === "delete" ? (
              <Loader2 size={22} className="animate-spin text-(--primary)" />
            ) : (
              <Trash size={22} />
            )}
            {loadingAction === "delete"
              ? "Deleting Account..."
              : "Delete Account"}
          </button>
        </div>
        {showToast && (
          <Toast
            message={`Account deleted successfully`}
            onClose={() => setShowToast(false)}
          />
        )}
        {/* FIXME: Toast is not displaying, fix it */}
      </div>
    </main>
  );
}

export default Settings;
