import Card from '@/components/ui/card';

export default function VideoInfo() {
  return (
    <Card>
      <h2 className="text-2xl font-semibold text-slate-900">
        Why I Switched My Morning Routine
      </h2>

      <div className="mt-4 flex flex-wrap gap-3">
        <span className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
          2.1M views
        </span>
        <span className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
          YouTube
        </span>
        <span className="rounded-full bg-green-100 px-4 py-1 text-sm text-green-700">
          Analysis Complete
        </span>
      </div>
    </Card>
  );
}
