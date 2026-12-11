'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import GradientBackground from '@/components/layout/GradientBackground';
import { useAuthContext } from '@/context/AuthContext';
import {
  analyzeVideo,
  getVideo,
  listVideos,
  type Video,
} from '@/services/videoService';
import { errorText } from '@/services/api';
import VideoChat from '@/components/analyze/VideoChat';
import VideoInfo from '@/components/analyze/VideoInfo';
import VideoInput from '@/components/analyze/VideoInput';
import AnalyzeHero from '@/components/analyze/AnalyzeHero';
import type { Status } from '@/types/status';
import Link from 'next/link';

function Workspace({
  history,
  signedIn,
}: {
  history: boolean;
  signedIn: boolean;
}) {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [video, setVideo] = useState<Video | null>(null);
  const [saved, setSaved] = useState<Video[] | null>(null);
  useEffect(() => {
    if (!history || !signedIn) return;
    let active = true;
    listVideos()
      .then((items) => {
        if (active) setSaved(items);
      })
      .catch((e) => {
        if (active) setError(errorText(e));
      });
    return () => {
      active = false;
    };
  }, [history, signedIn]);

  async function load(id?: string) {
    setError('');
    setStatus('loading');
    try {
      if (!id && !url.trim()) throw new Error('Please enter a YouTube URL.');
      setVideo(id ? await getVideo(id) : await analyzeVideo(url));
      setStatus('success');
    } catch (e) {
      setError(errorText(e));
      setStatus('error');
    }
  }

  return (
    <div className="mx-auto mt-14 w-full max-w-5xl space-y-6 px-6 pb-12">
      {video ? (
        <>
          <button
            onClick={() => {
              setVideo(null);
              setStatus('idle');
            }}
          >
            {history ? 'Back to history' : 'Analyze another video'}
          </button>
          <VideoInfo video={video} />
          <VideoChat key={video.video_id} videoId={video.video_id} />
        </>
      ) : history ? (
        <>
          <h1 className="text-3xl font-semibold">Video history</h1>
          <Link href="/analyze" className="underline">
            Analyze a video
          </Link>
          {!signedIn ? (
            <p>Log in to view your videos.</p>
          ) : !saved && !error ? (
            <p>Loading videos…</p>
          ) : saved?.length === 0 ? (
            <p>No saved videos yet.</p>
          ) : (
            saved?.map((item) => (
              <button
                key={item.video_id}
                disabled={status === 'loading'}
                className="block underline"
                onClick={() => load(item.video_id)}
              >
                {item.title}
              </button>
            ))
          )}
        </>
      ) : (
        <div className="flex flex-col items-center pt-24 text-center">
          <AnalyzeHero />
          <VideoInput
            url={url}
            setUrl={setUrl}
            status={status}
            handleAnalyze={() => load()}
          />
        </div>
      )}
      {error && (
        <p role="alert" className="text-center text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
function AnalyzeWorkspace() {
  const history = useSearchParams().get('history') === '1';
  const { user } = useAuthContext();
  return (
    <Workspace
      key={JSON.stringify([user?.email, history])}
      history={history}
      signedIn={!!user}
    />
  );
}
export default function AnalyzePage() {
  return (
    <GradientBackground>
      <Navbar />
      <Suspense>
        <AnalyzeWorkspace />
      </Suspense>
    </GradientBackground>
  );
}
