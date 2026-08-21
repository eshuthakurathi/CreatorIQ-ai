export type VideoMetrics = {
  title: string;
  views: number;
  likes: number;
  comments: number;
  engagementRate: number;
  retention: string;
};

type VideoCardProps = {
  label: string;
  data: VideoMetrics;
};

export default function VideoCard({ label, data }: VideoCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow">
      <p className="text-sm text-slate-400">{label}</p>

      <h3 className="mt-2 font-semibold text-slate-900">{data.title}</h3>

      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          Views:
          <span className="ml-2 font-semibold text-slate-900">
            {data.views.toLocaleString()}
          </span>
        </p>

        <p>
          Likes:
          <span className="ml-2 font-semibold text-slate-900">
            {data.likes.toLocaleString()}
          </span>
        </p>

        <p>
          Comments:
          <span className="ml-2 font-semibold text-slate-900">
            {data.comments.toLocaleString()}
          </span>
        </p>

        <p>
          Engagement:
          <span className="ml-2 font-semibold text-slate-900">
            {data.engagementRate}%
          </span>
        </p>

        <p>
          Retention:
          <span className="ml-2 font-semibold text-slate-900">
            {data.retention}
          </span>
        </p>
      </div>
    </div>
  );
}
