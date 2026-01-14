import { useEffect, useState } from "react";
import { getUser, logout } from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getUser().then(async (res) => {
      if (!res.ok) {
        navigate("/");
      } else {
        const data = await res.json();
        setUser(data);
      }
    });
  }, [navigate]);

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="w-[420px] rounded-2xl bg-slate-900/80 backdrop-blur p-10 shadow-2xl border border-slate-800 text-center">
        <h1 className="text-3xl font-semibold text-slate-100 mb-3">
          Hello, {user.name} 👋
        </h1>

        <p className="text-slate-400 mb-8">
          Session based authentication working
        </p>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-6 py-2.5 text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
