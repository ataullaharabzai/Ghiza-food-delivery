import axios from "axios";
import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { LogInIcon } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [loginMethod, setLoginMethod] = useState("phone");

  const [countryCode, setCountryCode] = useState("+93");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    let identifier;

    if (loginMethod === "phone") {
      const localPhone = phone.replace(/\D/g, "").replace(/^0/, "");
      const code = countryCode.replace(/\D/g, "");

      if (!localPhone) {
        setError("Phone number is required.");
        return;
      }

      if (!/^\d{7,15}$/.test(code + localPhone)) {
        setError("Invalid phone number.");
        return;
      }

      identifier = `+${code}${localPhone}`;
    } else {
      if (!email.trim()) {
        setError("Email is required.");
        return;
      }

      identifier = email.trim().toLowerCase();
    }

    if (!password) {
      setError("Password is required.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        {
          identifier,
          password,
        },
        {
          withCredentials: true,
        },
      );

      console.log(response.data?.message);
      navigate("/home");
    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  const handleGoogleLogin = () => {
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
            <p className="animate-bounce text-xl text-(--primary) sm:hidden">
              Ghiza
            </p>
          </div>

          <div className="w-full text-left">
            <h2 className="text-2xl font-semibold text-(--text) sm:text-3xl">
              Welcome to Ghiza
            </h2>

            <p className="mt-1 text-sm text-(--metadata) sm:text-base">
              Sign in to order from kitchens near you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            {/* Login method selector */}
            <div className="flex items-center gap-6 border-b border-(--border)">
              <button
                type="button"
                onClick={() => {
                  setLoginMethod("phone");
                  setError("");
                }}
                className={`relative pb-3 text-sm font-semibold transition-colors ${
                  loginMethod === "phone"
                    ? "text-(--primary)"
                    : "text-(--metadata) hover:text-(--text)"
                }`}
              >
                Phone number
                {loginMethod === "phone" && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-(--primary)" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLoginMethod("email");
                  setError("");
                }}
                className={`relative pb-3 text-sm font-semibold transition-colors ${
                  loginMethod === "email"
                    ? "text-(--primary)"
                    : "text-(--metadata) hover:text-(--text)"
                }`}
              >
                Email address
                {loginMethod === "email" && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-(--primary)" />
                )}
              </button>
            </div>

            {/* Phone section */}
            {loginMethod === "phone" && (
              <div className="form-group grid gap-1.5">
                <label
                  className="text-xs font-semibold tracking-wide text-(--text)"
                  htmlFor="phone"
                >
                  PHONE NUMBER
                </label>

                <div className="flex gap-2">
                  <input
                    type="text"
                    id="countryCode"
                    className="min-h-11 w-20 shrink-0 rounded-sm border border-(--border) px-3 text-sm text-(--text) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  />

                  <input
                    type="tel"
                    id="phone"
                    className="min-h-11 min-w-0 flex-1 rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                    placeholder="70 0000000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Email section */}
            {loginMethod === "email" && (
              <div className="form-group grid gap-1.5">
                <label
                  className="text-xs font-semibold tracking-wide text-(--text)"
                  htmlFor="email"
                >
                  EMAIL ADDRESS
                </label>

                <input
                  type="email"
                  id="email"
                  className="min-h-11 w-full rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                  placeholder="something@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            )}

            {/* Password */}
            <div className="form-group grid gap-1.5">
              <label
                className="text-xs font-semibold tracking-wide text-(--text)"
                htmlFor="password"
              >
                PASSWORD
              </label>

              <input
                type="password"
                id="password"
                className="min-h-11 w-full rounded-sm border border-(--border) px-3.5 py-2.5 text-sm text-(--text) placeholder:text-(--metadata) focus:border-(--primary) focus:outline-none focus:ring-2 focus:ring-(--highlight)"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-sm text-(--color-danger)" role="alert">
                {error}
              </p>
            )}

            {/* Google separator */}
            <div className="flex w-full items-center gap-3 text-xs font-medium text-(--metadata)">
              <span className="h-px flex-1 bg-(--border)" />
              <span>OR</span>
              <span className="h-px flex-1 bg-(--border)" />
            </div>

            {/* Google login */}
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="flex min-h-11 w-full items-center justify-center gap-3 rounded-sm border border-(--border) px-4 py-2.5 font-medium text-(--text) transition-colors hover:bg-gray-50 cursor-pointer"
            >
              <FcGoogle size={22} />
              Continue with Google
            </button>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="min-h-11 w-full rounded-full bg-(--primary) px-4 py-2.5 font-semibold text-(--surface) transition-colors hover:bg-(--primary-hover) disabled:cursor-not-allowed disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <LogInIcon size={22} />
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="login-text text-center text-sm text-(--metadata)">
            <span className="text-[12px]">Don't have an account?</span>

            <NavLink
              to="/signup"
              className="ml-1 font-semibold text-(--text) underline decoration-(--primary) underline-offset-4"
            >
              Sign up
            </NavLink>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
