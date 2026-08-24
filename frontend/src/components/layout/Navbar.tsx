'use client';

import { useAuthContext } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { LineChart, ArrowLeftRight, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const AuthModal = dynamic(() => import('@/components/auth/AuthModal'), {
  ssr: false,
});

export default function Navbar() {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { user, setUser } = useAuthContext();
  const [profileOpen, setProfileOpen] = useState(false);

  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresButtonRef = useRef<HTMLButtonElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // refs to the two menu items, in order
  const menuItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  function closeFeaturesMenu(returnFocus: boolean) {
    setFeaturesOpen(false);
    if (returnFocus) featuresButtonRef.current?.focus();
  }

  function openFeaturesMenu(focusFirst: boolean) {
    setFeaturesOpen(true);
    if (focusFirst) {
      // wait for menu to render, then focus first item
      requestAnimationFrame(() => menuItemRefs.current[0]?.focus());
    }
  }

  function handleMenuKeyDown(e: React.KeyboardEvent, index: number) {
    const items = menuItemRefs.current;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = items[index + 1] ?? items[0];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = items[index - 1] ?? items[items.length - 1];
      prev?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeFeaturesMenu(true);
    } else if (e.key === 'Tab') {
      // let it close naturally when tabbing away
      closeFeaturesMenu(false);
    }
  }

  // Close on Escape globally (profile menu + fallback)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setProfileOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        featuresRef.current &&
        !featuresRef.current.contains(e.target as Node)
      ) {
        setFeaturesOpen(false);
      }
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
      <nav className="sticky top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 bg-white/80 backdrop-blur-md">
        {/* Logo */}
        <div className="text-xl font-bold text-slate-900">CreatorIQ.ai</div>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-sm font-medium text-slate-700">
          {/* Home */}
          <Link href="/#home" className="transition hover:text-slate-900">
            Home
          </Link>

          <div
            className="relative flex items-center gap-1"
            ref={featuresRef}
            onMouseEnter={() => setFeaturesOpen(true)}
            onMouseLeave={() => setFeaturesOpen(false)}
          >
            <Link href="/#features" className="transition hover:text-slate-900">
              Features
            </Link>

            <button
              ref={featuresButtonRef}
              type="button"
              aria-expanded={featuresOpen}
              aria-haspopup="true"
              aria-controls="features-menu"
              aria-label="Toggle features menu"
              onClick={() =>
                featuresOpen
                  ? closeFeaturesMenu(false)
                  : openFeaturesMenu(false)
              }
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  openFeaturesMenu(true);
                } else if (e.key === 'Escape') {
                  closeFeaturesMenu(true);
                }
              }}
              className="flex items-center transition hover:text-slate-900"
            >
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  featuresOpen && 'rotate-180',
                )}
              />
            </button>

            {/* Dropdown */}

            {/* Dropdown */}
            <div
              id="features-menu"
              role="menu"
              aria-label="Features"
              className={cn(
                'absolute left-0 top-full z-50 w-60 pt-3  transition-all duration-150',
                featuresOpen
                  ? 'visible translate-y-0 opacity-100'
                  : 'invisible -translate-y-1 opacity-0',
              )}
            >
              <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/10">
                <Link
                  href="/analyze"
                  role="menuitem"
                  ref={(el) => {
                    menuItemRefs.current[0] = el;
                  }}
                  tabIndex={featuresOpen ? 0 : -1}
                  onClick={() => closeFeaturesMenu(false)}
                  onKeyDown={(e) => handleMenuKeyDown(e, 0)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 focus:bg-slate-50 focus:outline-none"
                >
                  <LineChart
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-400"
                  />
                  Analyze Video
                </Link>

                <Link
                  href="/compare"
                  role="menuitem"
                  ref={(el) => {
                    menuItemRefs.current[1] = el;
                  }}
                  tabIndex={featuresOpen ? 0 : -1}
                  onClick={() => closeFeaturesMenu(false)}
                  onKeyDown={(e) => handleMenuKeyDown(e, 1)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 focus:bg-slate-50 focus:outline-none"
                >
                  <ArrowLeftRight
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-400"
                  />
                  Compare Videos
                </Link>
              </div>
            </div>
          </div>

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

                <p className="text-xs text-slate-500">{user.email}</p>

                <hr className="my-3" />

                <button
                  type="button"
                  role="menuitem"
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
        <AuthModal onClose={() => setShowLogin(false)} setUser={setUser} />
      )}
    </>
  );
}
