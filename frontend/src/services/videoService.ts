import type { CompareResult } from '@/types/compareResult';



export function analyzeVideo(_url: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 9000);
  });
}
export function compareVideos(
  _urlA: string,
  _urlB: string,
): Promise<CompareResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const dummyResult: CompareResult = {
        videoA: {
          title: 'How I Built My Morning Routine',
          views: 2100000,
          likes: 85000,
          comments: 4200,
          engagementRate: 6.2,
          retention: '72%',
        },
        videoB: {
          title: 'My Productive Day Explained',
          views: 650000,
          likes: 21000,
          comments: 1200,
          engagementRate: 3.8,
          retention: '48%',
        },
        winner: 'Video A',
        insight:
          'Video A performed better because it created curiosity within the first 3 seconds and maintained stronger audience retention.',
        recommendation:
          'Use a stronger opening hook, show the final result earlier, and reduce the explanation before delivering value.',
      };

      resolve(dummyResult);
    }, 1500);
  });
}