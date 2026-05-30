'use client';
import React from "react";
import Link from "next/link";
import bgImage from '../../public/herobanner/signin.png'
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-black bg-gradient-to-r from-black via-slate-900 to-slate-800 flex flex-col" style={{
        backgroundImage: `url(${bgImage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>

      {/* Top-left LOGO only */}
      <div className="px-10 py-6">
        <Link href={'/'} className="text-2xl font-bold tracking-tight text-white">
          DronePower
        </Link>
      </div>

      {/* Center Content */}
      <main className="flex flex-1 justify-center items-center px-4">
        <div className="w-full max-w-sm bg-white/10 backdrop-blur-xl rounded-xl shadow-2xl border border-white/20 p-8">

          <h2 className="text-3xl font-semibold text-white text-center mb-6">
            Sign In
          </h2>

          {/* Email Input */}
          <label className="text-sm text-white/80">Email</label>
          <input
            type="email"
            className="w-full mt-1 mb-4 px-4 py-2 rounded-md bg-white/15 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="you@example.com"
          />

          {/* Password */}
          <label className="text-sm text-white/80">Password</label>
          <input
            type="password"
            className="w-full mt-1 mb-6 px-4 py-2 rounded-md bg-white/15 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-sky-400"
            placeholder="••••••••"
          />

          {/* Submit Button */}
          <button onClick={()=>router.push('/dashboard')} className="w-full bg-sky-500 hover:bg-sky-400 transition px-4 py-2 rounded-md text-white font-semibold mb-4">
            Sign In
          </button>

          {/* Link */}
          <div className="text-center text-sm text-white/70">
            Don’t have an account?{" "}
            <Link href="/signup" className="text-sky-400 hover:underline">
              Create one
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
