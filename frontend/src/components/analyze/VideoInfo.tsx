import Card from '@/components/ui/card';
import type { Video } from '@/services/videoService';

export default function VideoInfo({ video }: { video: Video }) {
  const insights = video.insights;
  return (
    <Card className="space-y-4 text-slate-800">
      <h2 className="text-2xl font-semibold">{video.title}</h2>
      <p>
        {[
          video.channel,
          video.duration != null
            ? Math.floor(video.duration / 60) +
              'm ' +
              (video.duration % 60) +
              's'
            : null,
        ]
          .filter(Boolean)
          .join(' · ')}
      </p>
      {insights?.summary && <p>{insights.summary}</p>}
      {insights?.content_type && (
        <p>
          <strong>Content type</strong> · {insights.content_type}
        </p>
      )}
      {insights?.target_audience && (
        <p>
          <strong>Audience</strong> · {insights.target_audience}
        </p>
      )}
      {insights?.key_topics?.length ? (
        <p>
          <strong>Topics</strong> · {insights.key_topics.join(', ')}
        </p>
      ) : null}
      {insights?.key_takeaways?.length ? (
        <div>
          <h3 className="font-semibold">Key takeaways</h3>
          <ul className="list-disc pl-5">
            {insights.key_takeaways.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  );
}
