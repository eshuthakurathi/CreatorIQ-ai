'use client';

import { useEffect } from 'react';
import Button from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-semibold text-slate-900">
        Something went wrong
      </h2>
      <p className="mt-3 max-w-md text-slate-600">
        An unexpected error occurred. Please try again.
      </p>
      <Button onClick={reset} className="mt-6 px-6">
        Try again
      </Button>
    </div>
  );
}
