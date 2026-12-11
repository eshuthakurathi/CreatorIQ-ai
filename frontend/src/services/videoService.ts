import { api } from './api';

export type Video = {
  video_id: string;
  title: string;
  channel: string | null;
  duration: number | null;
  insights: {
    summary?: string;
    key_topics?: string[];
    key_takeaways?: string[];
    target_audience?: string;
    content_type?: string;
  } | null;
};

export async function analyzeVideo(url: string) {
  return (await api<{ data: Video }>('/videos/ingest', { url: url.trim() }))
    .data;
}
export async function listVideos() {
  return (await api<{ data: Video[] }>('/videos')).data;
}
export async function getVideo(id: string) {
  return (await api<{ data: Video }>('/videos/' + encodeURIComponent(id))).data;
}
