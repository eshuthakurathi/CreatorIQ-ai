'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

type ProfileMenuProps = {
  user: {
    name: string;
    email: string;
  };
  setUser: (user: null) => void;
};

export default function ProfileMenu({
  user,
  setUser,
}: ProfileMenuProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setProfileOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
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

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside,
      );
    };
  }, []);

  return (
    <div className="relative" ref={profileRef}>
      <button
        type="button"
        aria-expanded={profileOpen}
        aria-haspopup="true"
        aria-controls="profile-menu"
        aria-label={`Account menu for ${user.name}`}
        onClick={() =>
          setProfileOpen((prev) => !prev)
        }
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setProfileOpen(false);
          }
        }}
        className="
          flex h-10 w-10
          cursor-pointer
          items-center
          justify-center
          rounded-full
          bg-slate-900
          font-medium
          text-white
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
            onClick={() => setProfileOpen(false)}
            className="
              block
              text-sm
              text-slate-700
              hover:text-slate-900
            "
          >
            Upgrade to Pro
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
            Profile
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
            Settings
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
            Help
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
            Logout
          </button>
        </div>
      )}
    </div>
  );
}