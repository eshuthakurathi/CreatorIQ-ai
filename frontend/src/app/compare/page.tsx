'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import GradientBackground from '@/components/layout/GradientBackground';
import VideoInfo from '@/components/analyze/VideoInfo';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { analyzeVideo, type Video } from '@/services/videoService';
import { errorText } from '@/services/api';
import { useAuthContext } from '@/context/AuthContext';

function CompareForm() {
  const [urlA, setUrlA] = useState('');
  const [urlB, setUrlB] = useState('');
  const [videos, setVideos] = useState<Video[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function compare(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setVideos([]);
    setError('');
    try {
      const first = await analyzeVideo(urlA);
      const second =
        urlA.trim() === urlB.trim() ? first : await analyzeVideo(urlB);
      setVideos([first, second]);
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mx-auto mt-20 w-full max-w-4xl space-y-6 px-6 pb-12">
      <h1 className="text-center text-4xl font-bold">Compare Your Videos</h1>
      <p className="text-center">
        Compare the topics, audiences, and takeaways of two YouTube videos.
      </p>
      <form
        onSubmit={compare}
        className="space-y-4 rounded-3xl border bg-white/70 p-8"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            type="url"
            required
            disabled={busy}
            value={urlA}
            onChange={(e) => setUrlA(e.target.value)}
            placeholder="First YouTube URL"
          />
          <Input
            type="url"
            required
            disabled={busy}
            value={urlB}
            onChange={(e) => setUrlB(e.target.value)}
            placeholder="Second YouTube URL"
          />
        </div>
        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}
        <Button disabled={busy} className="w-full">
          {busy ? 'Analyzing videos…' : 'Compare videos'}
        </Button>
      </form>
      <div className="grid gap-6 md:grid-cols-2">
        {videos.map((video, i) => (
          <VideoInfo key={i} video={video} />
        ))}
      </div>
    </div>
  );
}
export default function ComparePage() {
  const { user } = useAuthContext();
  return (
    <GradientBackground>
      <Navbar />
      <CompareForm key={user?.email ?? ''} />
    </GradientBackground>
  );
}
