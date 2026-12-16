import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(""); 
    setLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (error) {
      setError(error.response?.data?.error || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex min-h-screen w-full items-center justify-center overflow-hidden  px-4 py-10 sm:px-6">
      {/* Login Form */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md rounded-2xl border border-white/30 bg-white/75 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10"
      >
        <h1 className="text-center text-3xl font-bold tracking-tight text-[var(--text-heading)] sm:text-4xl">
          Welcome Back
        </h1>

        <p className="py-3 text-center text-sm text-[var(--text-muted)] sm:text-base">
          Login to your account
        </p>

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-[var(--danger)]"
          >
            {error}
          </p>
        )}

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="font-semibold text-[var(--text-body)]"
          >
            Email
          </label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />

          <label
            htmlFor="password"
            className="mt-3 font-semibold text-[var(--text-body)]"
          >
            Password
          </label>

          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            className="w-full rounded-lg border border-[var(--border)] bg-white/80 px-3 py-3 text-sm text-[var(--text-body)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)] sm:text-base"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-7 w-full rounded-lg bg-[var(--primary)] px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 cursor-pointer hover:bg-[var(--primary-hover)] "
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-6 text-center text-sm text-[var(--text-body)] sm:text-base">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
