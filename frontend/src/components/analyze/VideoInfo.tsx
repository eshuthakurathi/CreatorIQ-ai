import Card from '@/components/ui/card';

type VideoInfoProps = {
  title?: string;
  views?: number;
  platform?: string;
};

export default function VideoInfo({
  title = 'Why I Switched My Morning Routine',
  views = 2100000,
  platform = 'YouTube',
}: VideoInfoProps) {
  return (
    <Card>
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>

      <div className="mt-4 flex flex-wrap gap-3">
        <span className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
          {views.toLocaleString()} views
        </span>
        <span className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
          {platform}
        </span>
        <span className="rounded-full bg-green-100 px-4 py-1 text-sm text-green-700">
          Analysis Complete
        </span>
      </div>
    </Card>
  );
}
