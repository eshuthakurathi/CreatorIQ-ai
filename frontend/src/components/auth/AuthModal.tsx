'use client';

import { X } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";

type AuthModalProps = {
  onClose: () => void;
  setUser: (user: any) => void;
};

type Mode = "login" | "signup";

export default function AuthModal({
  onClose,
  setUser,
}: AuthModalProps) {

  const [mode, setMode] = useState<Mode>("login");
  const [error, setError] = useState("");
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");


function handleSubmit() {

  setError("");

  if (mode === "signup") {

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
  setError("Please enter a valid email address");
  return;
}

    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }

    if (!confirmPassword.trim()) {
      setError("Please confirm your password");
      return;
    }

    if (password !== confirmPassword) {
  setError("Passwords do not match");
  return;
}

setUser({
  name: name,
  email: email,
});

setName("");
setEmail("");
setPassword("");
setConfirmPassword("");


onClose();

  }

}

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

        {mode === "signup" && (
  <input
    type="text"
    placeholder="Name"
     value={name}
    onChange={(e) => setName(e.target.value)}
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
)}


<input
  type="email"
  placeholder="Email"
  value={email}
onChange={(e) => setEmail(e.target.value)}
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
<input
  type="password"
  placeholder="Password"
  value={password}
onChange={(e) => setPassword(e.target.value)}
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


{mode === "signup" && (
  <input
    type="password"
    placeholder="Confirm Password"
    value={confirmPassword}
onChange={(e) => setConfirmPassword(e.target.value)}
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
)}

{error && (
  <p className="mt-3 text-sm text-red-500">
    {error}
  </p>
)}

        <button
        onClick={handleSubmit}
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
         {mode === "login" ? "Login" : "Create Account"}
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