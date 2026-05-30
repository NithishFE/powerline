'use client';
import { useRouter } from "next/navigation";
import React from "react";

const Navbar: React.FC = () => {
    const router = useRouter(); 
return(
    <header className="flex items-center justify-between px-12 py-6">
          <div className="text-2xl font-bold tracking-tight">
            DronePower
          </div>

          <nav className="flex items-center gap-8 text-sm font-medium text-slate-100">
            <a href="home" className="hover:text-white">Home</a>
            <a href="about" className="hover:text-white">About</a>
            <a href="services" className="hover:text-white">Services</a>
            <a href="contact" className="hover:text-white">Contact</a>
            <button onClick={() => router.push("/signin")} className="rounded-md pointer cursor-pointer px-4 py-2 text-sm font-semibold border border-white/70 bg-white/5 hover:bg-white/10 transition">
              Sign In
            </button>
            <button onClick={()=>router.push('/signup')} className="rounded-md cursor-pointer px-4 py-2 text-sm font-semibold bg-sky-500 hover:bg-sky-400 transition">
              Get Started
            </button>
          </nav>    
        </header>
)
}

export default Navbar;