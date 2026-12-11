import type { Status } from '@/types/status';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
type VideoInputProps = {
  url: string;
  setUrl: (url: string) => void;
  status: Status;
  handleAnalyze: () => void;
};

export default function VideoInput({
  url,
  setUrl,
  status,
  handleAnalyze,
}: VideoInputProps) {
  return (
    <div className="mt-10 w-full max-w-3xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          value={url}
          disabled={status === 'loading'}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a YouTube, Reels, TikTok, or Shorts link..."
          className="flex-1 focus:ring-2 focus:ring-[#FF5A36]/50"
        />

        <Button
          type="button"
          disabled={status === 'loading'}
          onClick={handleAnalyze}
          className="px-6"
        >
          {status === 'loading' ? 'Analyzing...' : 'Analyze Video'}
        </Button>
      </div>
    </div>
  );
}
