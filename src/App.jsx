import React, { useState } from "react";

// --- SVG ICONS ---
const LogoutIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 mr-2"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);

const LoadingSpinner = () => (
  <svg
    className="animate-spin h-5 w-5 text-white"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    ></circle>
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0
      c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);

// --- ADMIN DASHBOARD ---
const AdminDashboard = () => (
  <div className="text-white">
    <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
    <p className="text-slate-400">
      Welcome Admin! Manage tickets, view analytics, and control users.
    </p>
  </div>
);

// --- USER PORTAL ---
const UserPortal = () => (
  <div className="text-white">
    <h2 className="text-2xl font-bold mb-4">User Portal</h2>
    <p className="text-slate-400">Welcome User! Submit and view your tickets.</p>
  </div>
);

// --- AUTH PAGE ---
const AuthPage = ({ setUser }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("User");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // --- handle sign up or login ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let response;

      if (isLogin) {
        // LOGIN: Simulate backend detecting the role
        // Example backend endpoint: /api/login
        response = await fakeBackendLogin(email, password);
      } else {
        // SIGNUP: Send chosen role to backend
        // Example backend endpoint: /api/signup
        response = await fakeBackendSignup(email, password, role);
      }

      if (response.success) {
        setUser({ email: response.email, role: response.role });
      } else {
        alert(response.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 text-slate-300">
      <div className="w-full max-w-md bg-slate-800/50 border border-slate-700 p-8 rounded-2xl shadow-2xl shadow-cyan-500/10">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="text-center text-slate-400 mb-8">
          {isLogin ? "Log in to continue" : "Sign up to get started"}
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-slate-300 mb-2"
              >
                Sign up as
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-slate-900/70 border border-slate-700 text-white rounded-lg p-3 focus:ring-cyan-500 focus:border-cyan-500 transition"
              >
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900/70 border border-slate-700 text-white rounded-lg p-3 focus:ring-cyan-500 focus:border-cyan-500 transition"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-300 mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-900/70 border border-slate-700 text-white rounded-lg p-3 focus:ring-cyan-500 focus:border-cyan-500 transition"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 flex items-center justify-center disabled:opacity-50"
          >
            {isLoading ? <LoadingSpinner /> : isLogin ? "Log In" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-400 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-medium text-cyan-400 hover:underline ml-2"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </p>
      </div>
    </div>
  );
};

// --- SIMULATED BACKEND CALLS (replace with real API later) ---
const fakeBackendSignup = async (email, password, role) => {
  console.log("Creating account as:", role);
  return new Promise((resolve) =>
    setTimeout(() => resolve({ success: true, email, role }), 1200)
  );
};

const fakeBackendLogin = async (email, password) => {
  console.log("Logging in:", email);
  // Simulate backend detecting role based on email
  const role = email.includes("admin") ? "Admin" : "User";
  return new Promise((resolve) =>
    setTimeout(() => resolve({ success: true, email, role }), 1000)
  );
};

// --- MAIN APP ---
function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <AuthPage setUser={setUser} />;
  }

  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 font-sans">
      <div className="max-w-6xl mx-auto p-6">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-slate-700">
          <h1 className="text-3xl font-bold text-white">
            Tech Support Dashboard
          </h1>
          <button
            onClick={() => setUser(null)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center transition"
          >
            <LogoutIcon />
            Logout
          </button>
        </header>

        <main>
          {user.role === "Admin" ? <AdminDashboard /> : <UserPortal />}
        </main>
      </div>
    </div>
  );
}

export default App;
