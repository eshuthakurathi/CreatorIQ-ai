import PlatformPills from './PlatformPills';

export default function Hero() {
  return (
    <section className="text-center pt-20 px-6">
      <h1 className="text-5xl font-bold tracking-tight text-slate-900">
        Stop Guessing. Start Growing.
      </h1>

      <p className="mt-6 text-lg text-slate-900 max-w-2xl mx-auto">
        Analyze YouTube, Reels, Shorts and TikTok videos with AI-powered
        insights and evidence-backed recommendations.
      </p>

      <PlatformPills />
    </section>
  );
}
