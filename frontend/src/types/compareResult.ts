import type { VideoMetrics } from '@/types/videoMetrics';

export type CompareResult = {
  videoA: VideoMetrics;
  videoB: VideoMetrics;
  winner: string;
  insight: string;
  recommendation: string;
};
