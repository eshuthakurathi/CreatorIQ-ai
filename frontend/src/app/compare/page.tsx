'use client';

import Navbar from '@/components/layout/Navbar';
import { compareVideos } from '@/services/videoService';
import type { CompareResult } from '@/types/compareResult';
import type { Status } from '@/types/status';
import { useCriteriaToggle } from '@/hooks/useCriteriaToggle';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useState } from 'react';
import VideoCard from '@/components/compare/VideoCard';

import GradientBackground from '@/components/layout/GradientBackground';

const criteriaOptions = [
  {
    id: 'hooks',
    label: 'Hooks',
  },
  {
    id: 'retention',
    label: 'Retention',
  },
  {
    id: 'likes',
    label: 'Likes',
  },
  {
    id: 'views',
    label: 'Views',
  },
  {
    id: 'comments',
    label: 'Comments',
  },
  {
    id: 'engagement',
    label: 'Engagement',
  },
];

export default function ComparePage() {
  const [urlA, setUrlA] = useState('');
  const [urlB, setUrlB] = useState('');

  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const [result, setResult] = useState<CompareResult | null>(null);

  const { selectedCriteria, toggleCriteria } = useCriteriaToggle();

  async function handleCompare() {
    if (!urlA.trim() || !urlB.trim()) {
      setErrorMessage('Please paste both video URLs.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setResult(null);

    const compareResult = await compareVideos(urlA, urlB);

    setResult(compareResult);
    setStatus('success');
  }

  return (
    <GradientBackground>
      <Navbar />
      <div className="mx-auto mt-20 w-full max-w-4xl px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Compare Your Videos
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Discover why one video performs better using AI-powered insights.
          </p>
        </div>

        {/* Input Section */}

        <div className="mt-10 rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg">
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              value={urlA}
              onChange={(e) => setUrlA(e.target.value)}
              placeholder="Paste first video URL..."
              className="focus:border-blue-500"
            />

            <Input
              value={urlB}
              onChange={(e) => setUrlB(e.target.value)}
              placeholder="Paste second video URL..."
              className="focus:border-blue-500"
            />
          </div>

          {/* Comparison Criteria */}

          <div className="mt-6">
            <p className="text-sm font-semibold text-slate-900">
              Compare based on:
            </p>

            <div className="mt-3 flex flex-wrap gap-3">
              {criteriaOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCriteria(item.id)}
                  className={`
          rounded-full
          border
          px-4
          py-2
          text-sm
          transition

          ${
            selectedCriteria.includes(item.id)
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          }
        `}
                >
                  {selectedCriteria.includes(item.id)
                    ? `✓ ${item.label}`
                    : item.label}
                </button>
              ))}
            </div>
          </div>

          {status === 'error' && (
            <p className="mt-4 text-sm text-red-500">{errorMessage}</p>
          )}

          <Button
            onClick={handleCompare}
            disabled={status === 'loading'}
            className="mt-6 w-full"
          >
            {status === 'loading' ? 'Analyzing Videos...' : 'Compare Videos'}
          </Button>
        </div>

        {result && (
          <div className="mt-10 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <VideoCard label="Video A" data={result.videoA} />

              <VideoCard label="Video B" data={result.videoB} />
            </div>

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <h2 className="font-semibold text-blue-900">
                🏆 Winner: {result.winner}
              </h2>

              <p className="mt-3 text-slate-700">{result.insight}</p>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <h2 className="font-semibold text-green-900">
                AI Recommendation
              </h2>

              <p className="mt-3 text-slate-700">{result.recommendation}</p>
            </div>
          </div>
        )}
      </div>
    </GradientBackground>
  );
}
