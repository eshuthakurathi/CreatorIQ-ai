'use client';

import { useState } from 'react';
import GradientBackground from "@/components/layout/GradientBackground";

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function AnalyzePage() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  function handleAnalyze() {
    if (!url.trim()) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    // Mock API call
    setTimeout(() => {
      setStatus('success');
    }, 1800);
  }

  return (

    <GradientBackground>
    <div className="mx-auto mt-14 w-full max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
      <p className="text-sm text-[#8F8B84]">Analyze a video</p>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="Paste a YouTube, Reels, TikTok, or Shorts link..."
          className="flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-[#F5F1E8] placeholder:text-[#8F8B84] focus:outline-none focus:ring-2 focus:ring-[#FF5A36]/50"
        />

        <button
          type="button"
          onClick={handleAnalyze}
          disabled={status === 'loading'}
          className="rounded-xl bg-[#F5F1E8] px-6 py-3 font-medium text-[#0A0A0C] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'loading' ? 'Analyzing...' : 'Analyze Video'}
        </button>
      </div>

      {status === 'error' && (
        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
          Please paste a valid video URL to continue.
        </div>
      )}

      {status !== 'idle' && status !== 'error' && (
        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
          <div className="h-16 w-28 shrink-0 rounded-lg bg-white/10" />

          <div className="flex-1">
            {status === 'loading' ? (
              <>
                <p className="text-sm text-[#F5F1E8]">
                  Pulling transcript and metadata...
                </p>

                <p className="mt-1 text-xs text-[#8F8B84]">
                  Understanding content structure and engagement patterns.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-[#F5F1E8]">
                  Why I Switched My Morning Routine
                </p>

                <p className="mt-1 text-xs text-[#8F8B84]">
                  2.1M views • YouTube
                </p>

                <div className="mt-4 rounded-xl border border-[#FFB454]/20 bg-[#FFB454]/5 p-4">
                  <p className="font-mono text-sm text-[#FFB454]">
                    Key Insight
                  </p>

                  <p className="mt-2 text-sm text-[#F5F1E8]">
                    Retention drops nearly 40% at the 0:03 mark. The opening
                    hook creates curiosity, but the promised payoff arrives too
                    late, causing viewers to leave early.
                  </p>
                </div>

                <div className="mt-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                  <p className="font-mono text-sm text-green-400">
                    Recommendation
                  </p>

                  <p className="mt-2 text-sm text-[#F5F1E8]">
                    Introduce the core value proposition within the first 2
                    seconds and show the outcome before explaining the process.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
    </GradientBackground>
  );
}