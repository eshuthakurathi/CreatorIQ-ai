'use client';

import Link from 'next/link';
import { LineChart, ArrowLeftRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';

export default function FeaturesMenu() {
  const [featuresOpen, setFeaturesOpen] = useState(false);

  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresButtonRef = useRef<HTMLButtonElement>(null);

  const menuItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  function closeFeaturesMenu(returnFocus: boolean) {
    setFeaturesOpen(false);

    if (returnFocus) {
      featuresButtonRef.current?.focus();
    }
  }

  function openFeaturesMenu(focusFirst: boolean) {
    setFeaturesOpen(true);

    if (focusFirst) {
      requestAnimationFrame(() => {
        menuItemRefs.current[0]?.focus();
      });
    }
  }

  function handleMenuKeyDown(
    e: React.KeyboardEvent,
    index: number,
  ) {
    const items = menuItemRefs.current;

    if (e.key === 'ArrowDown') {
      e.preventDefault();

      const next = items[index + 1] ?? items[0];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();

      const prev =
        items[index - 1] ?? items[items.length - 1];
      prev?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeFeaturesMenu(true);
    } else if (e.key === 'Tab') {
      closeFeaturesMenu(false);
    }
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        featuresRef.current &&
        !featuresRef.current.contains(e.target as Node)
      ) {
        setFeaturesOpen(false);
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
    <div
      className="relative flex items-center gap-1"
      ref={featuresRef}
      onMouseEnter={() => setFeaturesOpen(true)}
      onMouseLeave={() => setFeaturesOpen(false)}
    >
      <Link
        href="/#features"
        className="transition hover:text-slate-900"
      >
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
          className={cn(
            'h-3.5 w-3.5 transition-transform duration-200',
            featuresOpen && 'rotate-180',
          )}
        />
      </button>

      <div
        id="features-menu"
        role="menu"
        aria-label="Features"
        className={cn(
          'absolute left-0 top-full z-50 w-60 pt-3 transition-all duration-150',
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
            onKeyDown={(e) =>
              handleMenuKeyDown(e, 0)
            }
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 focus:bg-slate-50 focus:outline-none"
          >
            <LineChart className="h-4 w-4 text-slate-400" />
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
            onKeyDown={(e) =>
              handleMenuKeyDown(e, 1)
            }
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 focus:bg-slate-50 focus:outline-none"
          >
            <ArrowLeftRight className="h-4 w-4 text-slate-400" />
            Compare Videos
          </Link>
        </div>
      </div>
    </div>
  );
}