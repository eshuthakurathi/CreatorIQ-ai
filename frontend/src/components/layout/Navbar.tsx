'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';

import FeaturesMenu from '@/components/layout/FeaturesMenu';
import ProfileMenu from '@/components/layout/ProfileMenu';
import { useAuthContext } from '@/context/AuthContext';

const AuthModal = dynamic(() => import('@/components/auth/AuthModal'), {
  ssr: false,
});

export default function Navbar() {
  const [showLogin, setShowLogin] = useState(false);
  const { user, logout } = useAuthContext();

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
          <ProfileMenu user={user} setUser={logout} />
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

      {showLogin && <AuthModal onClose={() => setShowLogin(false)} />}
    </>
  );
}
