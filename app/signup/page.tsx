"use client";

import React, { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import bgImage from '../../public/herobanner/signupbg.png'

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!fullName || !phone || !email || !password || !confirm) {
      setError("Please fill out all fields.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Phone number must be at least 10 digits.");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return false;
    }
    setError(null);
    return true;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      // TODO: replace with your API call (e.g. fetch /api/auth/signup)
      await new Promise((res) => setTimeout(res, 800));
      router.push("/signin");
    } catch (err) {
      setError("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Background image from uploaded file (local path will be transformed by your environment)
  

  return (
    <div
      className="relative min-h-screen text-white"
      style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/20" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navbar: logo (left) + nav links (right) */}
        <header className="flex items-center justify-between px-6 md:px-10 py-6">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tight">
              DronePower
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-100">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/#about" className="hover:text-white">
              About
            </Link>
            <Link href="/#services" className="hover:text-white">
              Services
            </Link>
            <Link href="/#contact" className="hover:text-white">
              Contact
            </Link>
          </nav>
        </header>

        {/* Center form */}
        <main className="flex flex-1 justify-center items-center px-4 pb-10">
          <div className="w-full max-w-md bg-white/10 backdrop-blur-xl p-8 rounded-xl border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-semibold text-center mb-6">Create Account</h2>

            {error && (
              <div className="mb-4 text-sm text-red-300 bg-red-900/30 p-3 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="text-sm text-white/80">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white focus:ring-2 focus:ring-sky-400"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm text-white/80">Phone Number</label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white focus:ring-2 focus:ring-sky-400"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-white/80">Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white focus:ring-2 focus:ring-sky-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-white/80">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white focus:ring-2 focus:ring-sky-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="text-sm text-white/80">Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white focus:ring-2 focus:ring-sky-400"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-sky-500 hover:bg-sky-400 text-white font-semibold px-4 py-2 rounded-md transition disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Sign Up"}
              </button>

              {/* Link */}
              <div className="text-center text-sm text-white/70 mt-2">
                Already have an account?{" "}
                <Link href="/signin" className="text-sky-400 hover:underline">
                  Sign In
                </Link>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
