'use client';

import Navbar from '@/components/layout/Navbar';
import { analyzeVideo } from '@/services/videoService';
import type { Status } from '@/types/status';
import { useState } from 'react';
import GradientBackground from '@/components/layout/GradientBackground';
import VideoChat from '@/components/analyze/VideoChat';
import VideoInfo from '@/components/analyze/VideoInfo';
import InsightCard from '@/components/analyze/InsightCard';
import RecommendationCard from '@/components/analyze/RecommendationCard';
import LoadingState from '@/components/analyze/LoadingState';
import AnalyzeHero from '@/components/analyze/AnalyzeHero';
import VideoInput from '@/components/analyze/VideoInput';

export default function AnalyzePage() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function handleAnalyze() {
    if (!url.trim()) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    await analyzeVideo(url);

    setStatus('success');
  }

  return (
    <GradientBackground>
      <Navbar />
      <div className="mx-auto mt-14 w-full max-w-5xl px-6">
        {/* Hero + Input + Loading */}

        {status !== 'success' && (
          <div
            className="
  flex
  flex-col
  items-center
  text-center
  pt-24
  "
          >
            <AnalyzeHero />

            <VideoInput
              url={url}
              setUrl={(value) => {
                setUrl(value);

                if (status === 'error') {
                  setStatus('idle');
                }
              }}
              status={status}
              handleAnalyze={handleAnalyze}
            />

            {/* Loading appears directly below button */}

            {status === 'loading' && <LoadingState />}

            {/* Error */}
            {status === 'error' && (
              <div
                className="
              mt-4
              rounded-xl
              border border-red-200
              bg-red-50
              p-3
              text-sm
              text-red-600
              "
              >
                Please paste a valid video URL to continue.
              </div>
            )}
          </div>
        )}

        {/* Results */}
        {status === 'success' && (
          <div className="mt-10  pb-12 space-y-6">
            {/* Video Information */}
            <VideoInfo />

            {/* Key Insight */}
            <InsightCard />

            {/* Recommendation */}
            <RecommendationCard />

            {/* Chat */}
            <VideoChat />
          </div>
        )}
      </div>
    </GradientBackground>
  );
}
