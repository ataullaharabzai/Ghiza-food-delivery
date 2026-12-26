import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../App.css";
import axios from "axios";
import { useOwner } from "../context/CurrentOwner";


function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [identifier, setIdentifier] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { refreshOwner } = useOwner();


  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  
async function handleSubmit(e) {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/owner/${
        isSignup ? "register" : "login"
      }`,
      isSignup
        ? formData
        : {
            identifier: identifier.trim(),
            password: formData.password,
          },
      { withCredentials: true }
    );

    const owner = await refreshOwner();

    if (!owner) {
      throw new Error("Authentication succeeded, but owner details could not be loaded.");
    }

    if (isSignup) {
      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
      });

      setIdentifier("");
      navigate("/register-restaurant", { replace: true });
    } else {
      navigate("/", { replace: true });
    }
  } catch (error) {
    console.error(error.message)
  } finally {
    setLoading(false);
  }
}


  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3000/api/owner/google";
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        <section className="relative hidden flex-col overflow-hidden bg-(--warn) px-10 py-16 text-white md:flex lg:px-20">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative z-10 flex flex-col gap-y-30">
            <div>
              <span className="mb-6 inline-flex rounded-md bg-white/20 px-4 py-2 text-xs font-bold tracking-[2px] text-(--brand-soft)">
                GHIZA CONSOLE
              </span>
              <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight lg:text-4xl">
                One console, three levels of access.
              </h1>
              <p className="max-w-lg text-base leading-8 text-slate-200">
                Super admins run the platform. Owners run their restaurant.
                Branch managers run the shift. Everyone signs in here — the
                console decides what they see.
              </p>
            </div>
            <div className="mt-10 flex max-w-lg flex-col">
              <div className="flex items-start gap-3 text-md leading-7 text-slate-200">
                <span className="text-xl text-(--white)">•</span>
                <p>
                  Orders, menu, discount codes, users, reviews and payouts in
                  one place
                </p>
              </div>
              <div className="flex items-start gap-3 text-md leading-7 text-slate-200">
                <span className="text-xl text-(--white)">•</span>
                <p>
                  Every action is scoped to the signed-in role and restaurant
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center bg-white px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-md">
            <div className="mb-9 md:hidden">
              <span className="mb-6 block text-xs font-bold tracking-[2px] text-sky-600">
                GHIZA CONSOLE
              </span>
              <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-slate-900">
                One console, three levels of access.
              </h2>

              <p className="text-sm leading-7 text-slate-500">
                Manage your restaurant from one place.
              </p>
            </div>

            <div className="mb-8 hidden md:block">
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-(--warn)">
                {isSignup ? "Create an account" : "Sign in"}
              </h2>

              <p className="text-sm leading-6 text-slate-500">
                {isSignup
                  ? "Create your Ghiza Console account."
                  : "Sign in to access your console."}
              </p>
            </div>

            <div className="mb-7 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setIsSignup(false);
                  setError("");
                }}
                className={`rounded-md py-2.5 text-sm font-semibold transition ${
                  !isSignup
                    ? "bg-white text-(--warn) shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSignup(true);
                  setError("");
                }}
                className={`rounded-md py-2.5 text-sm font-semibold transition ${
                  isSignup
                    ? "bg-white text-(--warn) shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="w-full flex justify-center items-center">
                <button
                type="button"
                  className="border px-4 py-2 rounded-sm cursor-pointer hover:bg-gray-50"
                  onClick={handleGoogleLogin}
                >
                  Continue with Google
                </button>
              </div>
              {isSignup && (
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="tel"
                    name="name"
                    autoComplete='name'
                    placeholder="Enter your Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-(--warn) focus:bg-white focus:ring-4 focus:ring-sky-600/10"
                  />
                </div>
              )}
              <div>
                <label
                  htmlFor={isSignup ? "email" : "identifier"}
                  className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700"
                >
                  {isSignup ? "WORK EMAIL" : "EMAIL OR PHONE NUMBER"}
                </label>
                <input
                  id={isSignup ? "email" : "identifier"}
                  type={isSignup ? "email" : "text"}
                  name={isSignup ? "email" : "identifier"}
                  value={isSignup ? formData.email : identifier}
                  onChange={
                    isSignup
                      ? handleChange
                      : (e) => setIdentifier(e.target.value)
                  }
                  placeholder={
                    isSignup
                      ? "Enter your email"
                      : "Enter your email or phone number"
                  }
                  autoComplete={isSignup ? "email" : "username"}
                  className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-(--warn) focus:bg-white focus:ring-4 focus:ring-sky-600/10"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700"
                >
                  {" "}
                  PASSWORD
                </label>

                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-(--warn) focus:bg-white focus:ring-4 focus:ring-sky-600/10"
                />
              </div>

              {isSignup && (
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[11px] font-bold tracking-[1.2px] text-slate-700"
                  >
                    PHONE NUMBER
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    autoComplete="new-password"
                    value={formData.phone}
                    onChange={handleChange}
                    className="h-13 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-(--warn) focus:bg-white focus:ring-4 focus:ring-sky-600/10"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="h-13 w-full rounded-lg bg-(--warn) text-sm font-bold text-white transition hover:bg-(--warn) disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-4 focus:ring-sky-600/20 active:scale-[0.99]"
              >
                {loading
                  ? "Please wait..."
                  : isSignup
                    ? "Create Account"
                    : "Login"}
              </button>

              {error && <p className="text-sm text-red-600">{error}</p>}
            </form>

            <p className="mt-7 text-xs leading-6 text-slate-500">
              {isSignup
                ? "Already have an account? "
                : "Forgot your password? "}

              <button
                type="button"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError("");
                }}
                className="font-semibold text-(--warn) hover:underline"
              >
                {isSignup
                  ? "Login here."
                  : "Ask your restaurant owner to resend the invite."}
              </button>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Login;
