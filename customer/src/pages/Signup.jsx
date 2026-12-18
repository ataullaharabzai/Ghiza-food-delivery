import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import {FcGoogle} from 'react-icons/fc'

function Signup() {
  const [phoneError, setPhoneError] = useState("");
  const [countryCode, setCountryCode] = useState("+93");
  const [phone, setPhone] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!phone.trim()) {
      setPhoneError("Phone number is required.");
      return;
    }

    if (!/^\d+$/.test(phone)) {
      setPhoneError("Invalid phone number");
      return;
    }

    const cleanPhone = phone.startsWith("0") ? phone.slice(1) : phone;

    if (!cleanPhone.startsWith("7")) {
      setPhoneError("Afghan numbers required 7 at first");
      return;
    }

    if (cleanPhone.length !== 9) {
      setPhoneError("Invalid phone number");
      return;
    }

    setPhoneError("");

    if (password.length < 9) {
      setPasswordError("Password must be at least 9 characters.");
      return;
    }

    setPasswordError("");

    const formData = {
      name,
      email,
      password,
      phone: `${countryCode}${cleanPhone}`,
    };

    // Send the data to backend
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        formData,
        {
          withCredentials: true,
        },
      );

      console.log(response.data.message);

      navigate("/home");
    } catch (error) {
      console.log(error.response?.data?.message || "Signup failed");
    }
  }
  
  const handleGoogle = () => {
    window.location.href = "http://localhost:3000/api/auth/google";
  };

  return (
    <main className="min-h-screen w-full sm:flex">
      <section className="hidden bg-(--primary) sm:flex sm:min-h-screen sm:w-2/5 sm:flex-col sm:justify-between sm:p-8 lg:p-10">
        <div className="info-content max-w-xl">
          <div className="mb-5 text-2xl font-bold text-(--text)">Ghiza</div>

          <h1 className="mb-1 text-3xl font-bold leading-tight text-(--text) lg:text-4xl">
            Jalalabad's kitchens, delivered.
          </h1>

          <p className="description max-w-lg text-md leading-relaxed text-(--text)">
            Order from verified restaurants near you. Pay with HesabPay, cash or
            your Ghiza wallet.
          </p>
        </div>

        <ul className="features list-disc space-y-3 pl-5 text-sm font-medium text-(--text)">
          <li>148 restaurants across Jalalabad</li>
          <li>Delivery in 25-35 minutes, or collect yourself</li>
        </ul>
      </section>

      <section className="flex min-h-screen w-full items-center justify-center bg-(--bg) px-4 py-8 sm:w-3/5 lg:px-14">
        <div className="mx-auto flex w-full max-w-md flex-col items-stretch gap-5 rounded-2xl p-5 sm:gap-6">
          <div>
            <p className="text-(--primary) text-xl animate-bounce sm:hidden">
              Ghiza
            </p>
          </div>

          <div className="w-full text-left">
            <h2 className="text-2xl font-semibold text-(--text) sm:text-3xl">
              Create your account
            </h2>
            <p className="mt-1 text-sm text-(--metadata) sm:text-base">
              Two minutes, then you can order.
            </p>
          </div>

          <button
            onClick={handleGoogle}
            type="button"
            className="flex min-h-11 w-full items-center justify-center gap-3 rounded-sm border border-(--border) px-4 py-2.5 font-medium text-(--text) transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary) cursor-pointer"
          >
            <FcGoogle size={22} />
            Continue with Google
          </button>

          <div className="flex w-full items-center gap-3 text-xs font-medium text-(--primary)">
            <span className="h-px flex-1 bg-(--border)"></span>
            <span>OR</span>
            <span className="h-px flex-1 bg-(--border)"></span>
          </div>

          <form
            id="signup-form"
            className="w-full space-y-4"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="fullname"
              >
                FULL NAME
              </label>
              <input
                type="text"
                name="name"
                className="inputs min-h-11 w-full rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                id="fullname"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="phone"
              >
                PHONE NUMBER
              </label>
              <div className="phone-input flex gap-2">
                <input
                  type="text"
                  id="countryCode"
                  className="country-code inputs min-h-11 w-20 shrink-0 rounded-sm border border-(--border) px-3 text-sm text-(--text) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                  // placeholder="+93"
                  readOnly
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                />
                <input
                  type="tel"
                  name="phone"
                  className={`inputs min-h-11 min-w-0 flex-1 rounded-sm border ${phoneError ? "border-(--color-danger)" : "border-(--border)"} px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)`}
                  id="phone"
                  placeholder="70 12345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              {phoneError && (
                <p
                  id="phone-error"
                  className="text-sm text-(--color-danger)"
                  role="alert"
                >
                  {phoneError}
                </p>
              )}
            </div>

            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="email"
              >
                EMAIL (OPTIONAL)
              </label>
              <input
                type="email"
                name="email"
                className="inputs min-h-11 w-full rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                id="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="password"
              >
                PASSWORD
              </label>
              <input
                className={`inputs min-h-11 w-full rounded-sm border px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:outline-none focus:ring-2 ${passwordError ? "border-(--color-danger) focus:border-(--color-danger) focus:ring-(--color-danger-bg)" : "border-(--border) focus:border-(--primary) focus:ring-(--highlight)"}`}
                type="password"
                name="password"
                id="password"
                placeholder="At least 9 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {passwordError && (
                <p
                  id="password-error"
                  className="text-sm text-(--color-danger)"
                  role="alert"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="referral"
              >
                REFERRAL CODE (OPTIONAL)
              </label>
              <input
                type="text"
                className="inputs min-h-11 w-full rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                id="referral"
                placeholder="ATA-101"
              />
            </div>

            <label className="terms flex items-start gap-2.5 pt-1 text-sm leading-5 text-(--text)">
              <input
                className="mt-0.5 size-4 shrink-0 accent-(--primary)"
                type="checkbox"
              />
              <span className="text-(--metadata)">
                I agree to the Terms of Service and Privacy Policy
              </span>
            </label>

            <button
              id="submit-btn"
              type="submit"
              className="create-btn min-h-11 w-full rounded-full bg-(--primary) px-4 py-2.5 font-semibold text-(--surface) cursor-pointer transition-colors hover:bg-(--primary-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
            >
              Create account
            </button>
          </form>

          <p className="login-text text-center text-sm text-(--metadata)">
            Already have an account?
            <NavLink
              to="/login"
              className="ml-1 font-semibold text-(--text) underline decoration-(--primary) underline-offset-4"
            >
              Sign in
            </NavLink>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Signup;
