'use client';

import { useEffect } from 'react';
import Button from '@/components/ui/button';

export default function CompareError({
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
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h2 className="text-2xl font-semibold text-slate-900">
        Couldn&apos;t compare these videos
      </h2>
      <p className="mt-3 max-w-md text-slate-600">
        Something went wrong while comparing your videos. Please try again.
      </p>
      <Button onClick={reset} className="mt-6 px-6">
        Try again
      </Button>
    </div>
  );
}
