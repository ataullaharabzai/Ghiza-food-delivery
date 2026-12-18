import { useEffect, useState } from "react";
import BackButton from "../components/BackButton";
import axios from "axios";
import { CircleAlert, CircleCheck, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loader, setLoader] = useState(false);
  const [falseMsg, setFalseMsg] = useState("");
  const [trueMsg, setTrueMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authProvider, setAuthProvider] = useState("");

  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      setAuthProvider(currentUser.authProvider);
    }
  }, [currentUser]);

  async function handleSubmit(event) {
    event.preventDefault();
    setFalseMsg("");
    setTrueMsg("");

    const nextErrors = {};
    if (authProvider === "local" && !currentPassword)
      nextErrors.currentPassword = "Enter your current password.";
    if (!newPassword) nextErrors.newPassword = "Enter a new password.";
    if (!confirmPassword)
      nextErrors.confirmPassword = "Confirm your new password.";
    else if (newPassword && newPassword !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await handleUpdates();
  }

  function handleChange(setValue, field) {
    return (event) => {
      setValue(event.target.value);
      setErrors((previous) => ({
        ...previous,
        [field]: "",
        ...(field === "newPassword" || field === "confirmPassword"
          ? { confirmPassword: "" }
          : {}),
      }));
    };
  }

  const handleUpdates = async () => {
    setLoader(true);
    try {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      const response = await axios.patch(
        `${import.meta.env.VITE_API_URL}/auth/change-password`,
        {
          currentPassword,
          newPassword,
        },
        {
          withCredentials: true,
        },
      );

      console.log(response.data?.message);
      setTrueMsg(response.data?.message || "Password changed successfully.");
    } catch (error) {
      const message =
        error.response?.data?.message || "Could not change your password.";
      console.error(message);
      setFalseMsg(message);
    } finally {
      setLoader(false);
    }
  };

  return (
    <main className="min-h-screen bg-(--bg) px-4 py-6 text-(--text) sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-6 flex items-center gap-3">
          <BackButton fallback="/settings" />
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Change Password</h1>
            <p className="mt-1 text-sm text-(--metadata)">
              Update your account password.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-7"
          noValidate
        >
          {[
            ...(authProvider === "local"
              ? [
                  {
                    id: "current-password",
                    label: "Current Password",
                    value: currentPassword,
                    setValue: setCurrentPassword,
                    field: "currentPassword",
                  },
                ]
              : []),
            {
              id: "new-password",
              label: "New Password",
              value: newPassword,
              setValue: setNewPassword,
              field: "newPassword",
            },
            {
              id: "confirm-password",
              label: "Confirm New Password",
              value: confirmPassword,
              setValue: setConfirmPassword,
              field: "confirmPassword",
            },
          ].map(({ id, label, value, setValue, field }) => (
            <div key={id} className="space-y-2">
              <label htmlFor={id} className="text-sm font-medium">
                {label}
              </label>
              <div className="relative">
                <input
                  id={id}
                  name={field}
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    field === "currentPassword"
                      ? "current-password"
                      : "new-password"
                  }
                  value={value}
                  onChange={handleChange(setValue, field)}
                  aria-invalid={Boolean(errors[field])}
                  aria-describedby={errors[field] ? `${id}-error` : undefined}
                  className={`min-h-11 w-full rounded-lg border bg-(--bg) px-3 pr-11 text-sm outline-none transition focus:ring-2 ${
                    errors[field]
                      ? "border-(--color-danger) focus:ring-(--color-danger-bg)"
                      : "border-(--border) focus:border-(--primary) focus:ring-(--highlight)"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  aria-label={
                    showPassword ? "Hide passwords" : "Show passwords"
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-(--metadata) hover:text-(--text)"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors[field] && (
                <p
                  id={`${id}-error`}
                  className="text-sm text-(--color-danger)"
                  role="alert"
                >
                  {errors[field]}
                </p>
              )}
            </div>
          ))}

          <button
            type="submit"
            className="flex min-h-11 w-full items-center justify-center rounded-full bg-(--primary) px-5 text-sm font-semibold text-white transition hover:bg-(--primary-hover)"
          >
            Change Password
          </button>

          {loader && <Loader2 size={22} className="animate-spin" />}
          {falseMsg && (
            <div className="flex items-center justify-start gap-2">
              <div className="rounded-full flex items-center justify-center">
                <CircleAlert
                  className="size-9 text-white fill-rose-600"
                  size={22}
                />
              </div>
              <p className="text-md text-(--color-danger)">{falseMsg}</p>
            </div>
          )}

          {trueMsg && (
            <div className="flex items-center justify-start gap-2">
              <div className="rounded-full flex items-center justify-center">
                <CircleCheck
                  className="size-9 text-white fill-green-600"
                  size={22}
                />
              </div>
              <p className="text-md text-(--color-success)">{trueMsg}</p>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}

export default ChangePassword;
