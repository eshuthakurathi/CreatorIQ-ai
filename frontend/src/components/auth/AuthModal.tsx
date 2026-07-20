'use client';

import { X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";

type AuthModalProps = {
  onClose: () => void;
};

type Mode = "login" | "signup";

export default function AuthModal({
  onClose,
}: AuthModalProps) {

  const [mode, setMode] = useState<Mode>("login");

  return (
    <div
     onClick={onClose}
      className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/40 backdrop-blur-sm
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
        relative
        w-full max-w-md
        rounded-2xl
        bg-white
        p-8
        shadow-xl
        "
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-500"
        >
          <X size={20} />
        </button>
<div className="text-center">
  <h2 className="text-2xl font-semibold text-slate-900">
    CreatorIQ.ai
  </h2>

  <p className="mt-2 text-sm text-slate-600">
    {mode === "login"
      ? "Welcome back! Login to continue"
      : "Create your account to get started"}
  </p>
</div>

        <button
          className="
          mt-8
          flex w-full items-center justify-center gap-3
          rounded-xl
          border border-slate-500
          px-4 py-3
          font-medium text-slate-900
          hover:bg-slate-50
          "
        >
          <FcGoogle size={22} />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-500" />
          <span className="text-sm text-slate-500">
            OR
          </span>
          <div className="h-px flex-1 bg-slate-500" />
        </div>
<input
  type="email"
  placeholder="Email"
  className="
  w-full
  rounded-xl
  border border-slate-300
  px-4 py-3
  text-slate-900
  placeholder:text-slate-600
  outline-none
  "
/>
<input
  type="password"
  placeholder="Password"
  className="
  mt-4
  w-full
  rounded-xl
  border border-slate-300
  px-4 py-3
  text-slate-900
  placeholder:text-slate-600
  outline-none
  "
/>

        <button
          className="
          mt-5
          w-full
          rounded-xl
          bg-slate-900
          py-3
         font-medium text-slate-900
          text-white
          "
        >
          Login
        </button>

      <p className="mt-5 text-center text-sm text-slate-600">
  {mode === "login" ? (
    <>
      Don't have an account?{" "}
      <button
        onClick={() => setMode("signup")}
        className="font-medium text-slate-900"
      >
        Sign Up
      </button>
    </>
  ) : (
    <>
      Already have an account?{" "}
      <button
        onClick={() => setMode("login")}
        className="font-medium text-slate-900"
      >
        Login
      </button>
    </>
  )}
</p>
      </div>
    </div>
  );
}