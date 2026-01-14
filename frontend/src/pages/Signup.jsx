import { useState } from "react";
import { signup } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const res = await signup({ userName, email, password });

    if (res.ok) {
      navigate("/");
    } else {
      alert("Signup failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <form
        onSubmit={handleSubmit}
        className="w-96 rounded-2xl bg-slate-900/80 backdrop-blur p-8 shadow-2xl border border-slate-800"
      >
        <h2 className="text-3xl font-semibold text-slate-100 text-center mb-2">
          Create account
        </h2>

        <input
          className="w-full mb-4 rounded-lg bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-slate-200"
          placeholder="Username"
          onChange={e => setUserName(e.target.value)}
        />

        <input
          className="w-full mb-4 rounded-lg bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-slate-200"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full mb-6 rounded-lg bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-slate-200"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button className="w-full rounded-lg bg-emerald-600 py-3 text-white">
          Sign Up
        </button>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-400">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
