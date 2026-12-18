
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [formData, setFormData] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setFormData((prev) => ({ ...prev, password: "" }));
    setMessage("Profile updated successfully!");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 cursor-pointer">

      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-md sm:p-8">

        <div className="mb-8">

          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information and account settings.
          </p>
        </div>

        {message && (
          <div className="mb-5 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3">

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full py-3 outline-none"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3">
              {/* <Mail size={19} className="text-gray-400" /> */}

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full py-3 outline-none"
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3">
              {/* <Phone size={19} className="text-gray-400" /> */}

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full py-3 outline-none"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              New Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3">
              {/* <Lock size={19} className="text-gray-400" /> */}

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                className="w-full py-3 outline-none"
                placeholder="Leave empty to keep current password"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {/* <Save size={19} /> */}

            {loading ? "Updating..." : "Save Changes"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Profile;
