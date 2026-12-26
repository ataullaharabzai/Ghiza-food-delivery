import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterRestaurant() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    description: "",
    category: "",
    address: "",
    city: "",
    minPrice: "",
    deliveryFee: "",
    minPreparationTime: "",
    businessLicenseNumber: "",
  });

  const [logo, setLogo] = useState(null);
  const [openingTime, setOpeningTime] = useState("");
  const [closingTime, setClosingTime] = useState("");
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage("");

  try {
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    data.append("openingHours", `${openingTime} - ${closingTime}`);

    if (logo) {
      data.append("logo", logo);
    }

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/restaurant/restaurants`,
      data,
      { withCredentials: true }
    );

    setFormData({
      name: "",
      phone: "",
      email: "",
      description: "",
      category: "",
      address: "",
      city: "",
      minPrice: "",
      deliveryFee: "",
      minPreparationTime: "",
      businessLicenseNumber: "",
    });

    setLogo(null);
    setOpeningTime("");
    setClosingTime("");
    e.target.reset();

    navigate("/", { replace: true });

  } catch (error) {
    console.log("Backend error:", error.response?.data);
  } finally {
    setLoading(false);
  }
};

  const inputStyle =
    "w-full rounded-lg border border-(--line) bg-white px-4 py-3 text-sm outline-none transition focus:border-(--brand)";

  const labelStyle = "mb-2 block text-sm font-medium text-(--text)";

  return (
    <div className="min-h-screen bg-(--bg) px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-xl border border-(--line) bg-(--surface) p-6 sm:p-8">
        <div className="mb-8 border-b border-(--line) pb-5">
          <h1 className="text-2xl font-semibold text-(--text)">
            Restaurant Setup
          </h1>

          <p className="mt-2 text-sm text-(--muted)">
            Enter your restaurant information to get started with Ghiza.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <section>
            <h2 className="mb-5 text-base font-semibold text-(--text)">
              Basic Information
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelStyle}>Restaurant Name *</label>
                <input
                  className={inputStyle}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Restaurant name"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Email Address *</label>
                <input
                  className={inputStyle}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="restaurant@example.com"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Phone Number *</label>
                <input
                  className={inputStyle}
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0700000000"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Restaurant Category *</label>
                <select
                  className={inputStyle}
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Fast Food">Fast Food</option>
                  <option value="Pizza">Pizza</option>
                  <option value="Burger">Burger</option>
                  <option value="Cafe">Cafe</option>
                  <option value="Traditional Food">Traditional Food</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>Description</label>
                <textarea
                  className={inputStyle}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your restaurant..."
                  rows="3"
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelStyle}>Restaurant Logo</label>

                <input
                  className={inputStyle}
                  type="file"
                  accept="image/*"
                  onChange={(e) => setLogo(e.target.files[0])}
                />

                <p className="mt-2 text-xs text-(--muted)">
                  Upload your restaurant logo (optional).
                </p>

                {logo && (
                  <p className="mt-2 text-sm text-(--brand)">
                    Selected: {logo.name}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-base font-semibold text-(--text)">
              Restaurant Location
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelStyle}>City *</label>
                <input
                  className={inputStyle}
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Jalalabad"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Address *</label>
                <input
                  className={inputStyle}
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Restaurant address"
                  required
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-base font-semibold text-(--text)">
              Business Details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={labelStyle}>Opening Time *</label>
                <input
                  className={inputStyle}
                  type="time"
                  value={openingTime}
                  onChange={(e) => setOpeningTime(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Closing Time *</label>
                <input
                  className={inputStyle}
                  type="time"
                  value={closingTime}
                  onChange={(e) => setClosingTime(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Minimum Order Price *</label>
                <input
                  className={inputStyle}
                  type="number"
                  name="minPrice"
                  value={formData.minPrice}
                  onChange={handleChange}
                  placeholder="e.g. 200"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Delivery Fee *</label>
                <input
                  className={inputStyle}
                  type="number"
                  name="deliveryFee"
                  value={formData.deliveryFee}
                  onChange={handleChange}
                  placeholder="e.g. 50"
                  min="0"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>
                  Preparation Time (Minutes) *
                </label>
                <input
                  className={inputStyle}
                  type="number"
                  name="minPreparationTime"
                  value={formData.minPreparationTime}
                  onChange={handleChange}
                  placeholder="e.g. 30"
                  min="1"
                  required
                />
              </div>

              <div>
                <label className={labelStyle}>Business License Number</label>
                <input
                  className={inputStyle}
                  name="businessLicenseNumber"
                  value={formData.businessLicenseNumber}
                  onChange={handleChange}
                  placeholder="License number"
                />
              </div>
            </div>
          </section>

          {message && (
            <div className="rounded-lg bg-(--brand-soft) p-3 text-sm text-(--text)">
              {message}
            </div>
          )}

          <div className="border-t border-(--line) pt-5">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-(--brand) px-5 py-3 text-sm font-medium text-white transition hover:bg-(--brand-hover) disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? "Registering..." : "Register Restaurant"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterRestaurant;
