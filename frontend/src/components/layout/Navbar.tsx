"use client";

import Link from "next/link";
import { LineChart, ArrowLeftRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import AuthModal from "@/components/auth/AuthModal";


export default function Navbar() {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
 const [user, setUser] = useState<{
  name: string;
  email: string;
} | null>(null);
const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
    <nav className="sticky top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 bg-white/80 backdrop-blur-md">

      {/* Logo */}
      <div className="text-xl font-bold text-slate-900">
        CreatorIQ.ai
      </div>


      {/* Navigation */}
      <div className="flex items-center gap-8 text-sm font-medium text-slate-700">

        {/* Home */}
        <a
  href="#home"
  className="transition hover:text-slate-900"
>
  Home
</a>

       <div
  className="relative"
  onMouseEnter={() => setFeaturesOpen(true)}
  onMouseLeave={() => setFeaturesOpen(false)}
>
  <a
    href="#features"
    className="flex items-center gap-1 transition hover:text-slate-900"
  >
    Features

    <ChevronDown
      className={`h-3.5 w-3.5 transition-transform duration-200 ${
        featuresOpen ? "rotate-180" : ""
      }`}
    />
  </a>


  {/* Dropdown */}
  <div
    className={`absolute left-0 top-full z-50 w-60 pt-3 transition-all duration-150 ${
      featuresOpen
        ? "visible translate-y-0 opacity-100"
        : "invisible -translate-y-1 opacity-0"
    }`}
  >

    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/10">

      <Link
        href="/analyze"
        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
      >
        <LineChart className="h-4 w-4 text-slate-400" />
        Analyze Video
      </Link>


      <Link
        href="/compare"
        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900"
      >
        <ArrowLeftRight className="h-4 w-4 text-slate-400" />
        Compare Videos
      </Link>

    </div>

  </div>

</div>


        {/* About */}
       <a
  href="#about"
  className="transition hover:text-slate-900"
>
  About
</a>

      </div>
{/* Login */}
{user ? (
  <div className="relative">

    <div
      onClick={() => setProfileOpen(!profileOpen)}
      className="
      h-10 w-10
      rounded-full
      bg-slate-900
      text-white
      flex items-center justify-center
      font-medium
      cursor-pointer
      "
    >
      {user.name.charAt(0).toUpperCase()}
    </div>


    {profileOpen && (
      <div
        className="
        absolute right-0 mt-3
        w-52
        rounded-xl
        border border-slate-200
        bg-white
        p-4
        shadow-lg
        "
      >

        <p className="text-sm font-medium text-slate-900">
          {user.name}
        </p>

        <p className="text-xs text-slate-500">
          {user.email}
        </p>

        <hr className="my-3" />

        <button
          className="
          w-full
          text-left
          text-sm
          text-slate-700
          hover:text-slate-900
          "
        >
          History
        </button>

        <button
          className="
          mt-2
          w-full
          text-left
          text-sm
          text-slate-700
          hover:text-slate-900
          "
        >
          Logout
        </button>

      </div>
    )}

  </div>

) : (
  <button
    onClick={() => setShowLogin(true)}
    className="
    rounded-full 
    border border-slate-300 
    px-4 py-2 
    text-sm 
    font-medium 
    text-slate-800 
    transition 
    hover:bg-white/70
    "
  >
    Login
  </button>
)}

    </nav>

    {showLogin && (
  <AuthModal
    onClose={() => setShowLogin(false)}
    setUser={setUser}
  />
)}
  </>
);
}