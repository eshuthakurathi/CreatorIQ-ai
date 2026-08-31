'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import FeaturesMenu from '@/components/layout/FeaturesMenu';
import { useAuthContext } from '@/context/AuthContext';

import dynamic from 'next/dynamic';

const AuthModal = dynamic(() => import('@/components/auth/AuthModal'), {
  ssr: false,
});

export default function Navbar() {
  
  const [showLogin, setShowLogin] = useState(false);
  const { user, setUser } = useAuthContext();
  const [profileOpen, setProfileOpen] = useState(false);


  
  const profileRef = useRef<HTMLDivElement>(null);


useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setProfileOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 bg-white/80 backdrop-blur-md">
        {/* Logo */}
        <div className="text-xl font-bold text-slate-900">CreatorIQ.ai</div>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-sm font-medium text-slate-700">
          {/* Home */}
          <Link href="/#home" className="transition hover:text-slate-900">
            Home
          </Link>

          <FeaturesMenu />


          {/* About */}
          <Link href="/#about" className="transition hover:text-slate-900">
            About
          </Link>
        </div>
        {/* Login */}
        {user ? (
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              aria-expanded={profileOpen}
              aria-haspopup="true"
              aria-controls="profile-menu"
              aria-label={`Account menu for ${user.name}`}
              onClick={() => setProfileOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setProfileOpen(false);
              }}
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
            </button>

           {profileOpen && (
  <div
    id="profile-menu"
    role="menu"
    aria-label="Account"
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

    <Link
      href="/pricing"
      className="
        block
        text-sm
        text-slate-700
        hover:text-slate-900
      "
      onClick={() => setProfileOpen(false)}
    >
      💎 Upgrade to Pro
    </Link>

    <button
      type="button"
      role="menuitem"
      className="
        mt-2
        w-full
        text-left
        text-sm
        text-slate-700
        hover:text-slate-900
      "
    >
      📜 History
    </button>

    <button
      type="button"
      role="menuitem"
      className="
        mt-2
        w-full
        text-left
        text-sm
        text-slate-700
        hover:text-slate-900
      "
    >
      👤 Profile
    </button>

    <button
      type="button"
      role="menuitem"
      className="
        mt-2
        w-full
        text-left
        text-sm
        text-slate-700
        hover:text-slate-900
      "
    >
      ⚙️ Settings
    </button>

    <button
      type="button"
      role="menuitem"
      className="
        mt-2
        w-full
        text-left
        text-sm
        text-slate-700
        hover:text-slate-900
      "
    >
      ❓ Help
    </button>

    <button
      type="button"
      role="menuitem"
      onClick={() => {
        setUser(null);
        setProfileOpen(false);
      }}
      className="
        mt-2
        w-full
        text-left
        text-sm
        text-red-600
        hover:text-red-700
      "
    >
      🚪 Logout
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
        <AuthModal onClose={() => setShowLogin(false)} setUser={setUser} />
      )}
    </>
  );
}
