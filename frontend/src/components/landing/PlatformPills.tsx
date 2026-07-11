const platforms = [
  "YouTube",
  "Instagram Reels",
  "TikTok",
  "YouTube Shorts",
];

export default function PlatformPills() {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      {platforms.map((platform) => (
        <div
          key={platform}
          className="px-4 py-2 rounded-full border bg-white text-sm shadow-sm"
        >
          {platform}
        </div>
      ))}
    </div>
  );
}