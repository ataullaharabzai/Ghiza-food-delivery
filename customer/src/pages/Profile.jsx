import { useEffect, useRef, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Pencil,
  X,
  Check,
  Camera,
  Loader2,
  CircleCheck,
  CircleAlert,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";
import Toast from "../components/Toast";
import BackButton from "../components/BackButton";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [profileImagePreview, setProfileImagePreview] = useState("");
  const [imageSuccess, setImageSuccess] = useState("");
  const imageInputRef = useRef(null);

  const { currentUser, setCurrentUser } = useAuth();

  useEffect(() => {
    if (!profileImagePreview) return;
    return () => URL.revokeObjectURL(profileImagePreview);
  }, [profileImagePreview]);

  async function handleImageChange(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setErrorMsg("");
    setImageSuccess("");

    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please choose an image file.");
      return;
    }

    setLoading(true);

    try {
      const previewUrl = URL.createObjectURL(file);
      setProfileImagePreview(previewUrl);

      const formData = new FormData();
      formData.append("avatar", file);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/files/profileImage`,
        formData,
        { withCredentials: true },
      );

      setCurrentUser((previous) => ({
        ...previous,
        avatar: response.data.avatar,
      }));

      setImageSuccess(response.data.message || "Image uploaded successfully");
    } catch (error) {
      setProfileImagePreview("");
      setErrorMsg(
        error?.response?.data?.message ||
          error?.message ||
          "Image upload failed",
      );
    } finally {
      setLoading(false);
    }
  }

  function removeProfileImage() {
    setProfileImagePreview("");
    setCurrentUser((previous) => ({ ...previous, avatar: "" }));
    setErrorMsg("");
    setImageSuccess("");
  }

  function startEditing() {
    setName(currentUser?.name || "");
    setEmail(currentUser?.email || "");
    setPhone(currentUser?.phone || "");
    setIsEditing(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setErrorMsg("");
    setLoading(true);

    const formData = {
      name: name.trim(),
      email: email,
      phone: phone,
    };

    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_API_URL}/auth/update`,
        formData,
        {
          withCredentials: true,
        },
      );

      console.log("User Updated", response.data);

      setCurrentUser((previous) => ({ ...previous, ...formData }));
      setShowToast(true);
      setIsEditing(false);
    } catch (error) {
      setErrorMsg(
        error?.response?.data?.message ||
          "Failed to update profile",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-(--bg) px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <BackButton fallback="/settings" />
        <div>
          <h1 className="text-2xl font-bold text-(--text) sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-(--metadata)">
            Manage your personal information and account details.
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-(--border) bg-(--surface)">
          <div className="border-b border-(--border) p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  disabled={!isEditing || loading}
                  aria-label={
                    currentUser?.avatar
                      ? "Edit profile image"
                      : "Add profile image"
                  }
                  className="relative flex size-25 shrink-0 items-center justify-center overflow-hidden rounded-full border-3 bg-(--highlight) text-xl font-bold text-(--primary) disabled:cursor-default"
                >
                  {profileImagePreview || currentUser?.avatar ? (
                    <img
                      loading="lazy"
                      src={profileImagePreview || currentUser?.avatar}
                      alt={`${currentUser?.name || "Profile"} profile`}
                      className="size-full object-cover"
                    />
                  ) : (
                    currentUser?.name?.charAt(0)
                  )}
                  <span className="absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full bg-(--primary) text-white">
                    {currentUser?.avatar || profileImagePreview ? (
                      <Pencil size={15} />
                    ) : (
                      <Camera size={17} />
                    )}
                  </span>
                </button>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  aria-label="Select a profile image"
                />

                <div>
                  <h2 className="text-lg font-semibold text-(--text)">
                    {currentUser?.name}
                  </h2>

                  <p className="mt-1 text-sm text-(--metadata)">
                    {currentUser?.phone}
                  </p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={startEditing}
                  type="button"
                  className="flex min-h-10 items-center justify-center gap-2 rounded-sm border border-(--border) px-4 py-3 text-sm font-medium text-(--text) transition hover:bg-(--highlight)"
                >
                  <Pencil size={15} />
                  Edit Profile
                </button>
              )}
            </div>
            {isEditing && (
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  disabled={loading}
                  className="rounded-full border border-(--border) px-4 py-2 text-sm font-medium text-(--text) transition hover:bg-(--highlight) disabled:opacity-60"
                >
                  Update profile
                </button>
                <button
                  type="button"
                  onClick={removeProfileImage}
                  disabled={
                    loading || !(currentUser?.avatar || profileImagePreview)
                  }
                  className="rounded-full border border-(--border) px-4 py-2 text-sm font-medium text-(--text) transition hover:bg-(--highlight) disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Remove profile
                </button>
              </div>
            )}
          </div>
          {errorMsg && (
            <p
              className="flex items-center justify-start gap-2 px-5 pt-3 text-sm text-(--color-danger) sm:px-6"
              role="alert"
            >
              <CircleAlert size={22} />
              {errorMsg}
            </p>
          )}
          {imageSuccess && (
            <p
              className="flex items-center justify-start gap-2 px-5 pt-3 text-sm text-(--color-success) sm:px-6"
              role="alert"
            >
              <CircleCheck size={22} />
              {imageSuccess}
            </p>
          )}
          {loading && (
            <p className="px-5 pt-3 sm:px-6" role="alert">
              <Loader2 size={22} className="animate-spin" />
            </p>
          )}

          <form onSubmit={handleSubmit} className="p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-base font-semibold text-(--text)">
                Personal Information
              </h3>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-(--text)"
                >
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-(--metadata)"
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing}
                    placeholder={currentUser?.name}
                    className="min-h-11 w-full rounded-lg border border-(--border) bg-(--bg) pl-10 pr-3 text-sm text-(--text) outline-none transition focus:border-(--primary) focus:ring-2 focus:ring-(--highlight) disabled:cursor-default disabled:opacity-80"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-(--text)"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-(--metadata)"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!isEditing}
                    placeholder={currentUser?.email}
                    className="min-h-11 w-full rounded-lg border border-(--border) bg-(--bg) pl-10 pr-3 text-sm text-(--text) outline-none transition focus:border-(--primary) focus:ring-2 focus:ring-(--highlight) disabled:cursor-default disabled:opacity-80"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-(--text)"
                >
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-(--metadata)"
                  />

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={!isEditing}
                    placeholder={currentUser?.phone}
                    className="min-h-11 w-full rounded-lg border border-(--border) bg-(--bg) pl-10 pr-3 text-sm text-(--text) outline-none transition focus:border-(--primary) focus:ring-2 focus:ring-(--highlight) disabled:cursor-default disabled:opacity-80"
                  />
                </div>
              </div>
            </div>

            {isEditing && (
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  onClick={() => setIsEditing((prev) => !prev)}
                  type="button"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-(--border) px-5 text-sm font-medium text-(--text) transition hover:bg-(--highlight)"
                >
                  <X size={16} />
                  Cancel
                </button>

                <button
                  disabled={loading}
                  type="submit"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-(--primary) px-5 text-sm font-semibold text-white transition hover:bg-(--primary-hover)"
                >
                  {loading ? "" : <Check size={16} />}
                  {loading ? `Saving...` : "Save changes"}
                </button>
              </div>
            )}
            {showToast && (
              <Toast
                message={`Profile updated successfully`}
                onClose={() => setShowToast(false)}
              />
            )}
          </form>
        </section>

        {/* <section className="rounded-2xl border border-(--border) bg-(--surface) p-5 sm:p-6">
          <h3 className="mb-4 text-base font-semibold text-(--text)">
            Account Security
          </h3>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-(--highlight) text-(--primary)">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-medium text-(--text)">Password</p>

                <p className="mt-1 text-xs text-(--metadata)">
                  Keep your account secure
                </p>
              </div>
            </div>

            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-(--primary) transition hover:opacity-80"
            >
              Change
              <ChevronRight size={16} />
            </button>
          </div>
        </section> */}
      </div>
    </main>
  );
}

export default Profile;
