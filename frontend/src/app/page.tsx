import Link from 'next/link';
import GradientBackground from '@/components/layout/GradientBackground';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/landing/Hero';
import IngestCard from '@/components/landing/IngestCard';

export default function Home() {
  return (
    <GradientBackground>
      <Navbar />

      <section
        id="home"
        className="scroll-mt-24 min-h-screen flex flex-col justify-center"
      >
        <Hero />

        <IngestCard />
      </section>

      <section
        id="features"
        className="scroll-mt-24 min-h-screen py-32 mx-auto max-w-7xl px-6"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Powerful Features
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Understand why content performs and how to improve it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link
            href="/analyze"
            className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-slate-900">
              Analyze Video
            </h3>

            <p className="mt-4 text-slate-600">
              Paste a video URL and discover why it performed well or poorly.
              Get insights on hooks, retention, engagement, and audience
              behavior.
            </p>
          </Link>

          <Link
            href="/compare"
            className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h3 className="text-2xl font-semibold text-slate-900">
              Compare Videos
            </h3>

            <p className="mt-4 text-slate-600">
              Compare two videos side-by-side and uncover the differences that
              influenced performance and engagement.
            </p>
          </Link>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-24 min-h-[90vh] flex items-center px-10 md:px-20"
      >
        <div className="max-w-5xl -translate-y-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-600">
            ABOUT US
          </p>

          <h2 className="mt-8 text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 md:text-5xl">
            EVERY VIEW HAS A REASON,
            <br />
            EVERY DROP TELLS A STORY,
            <br />
            <br />
            EVERY CREATOR DESERVES ANSWERS,
            <br />
            AND EVERY VIDEO CAN PERFORM BETTER.
          </h2>
        </div>
      </section>

      <section
        id="why"
        className="scroll-mt-24 mx-auto max-w-5xl px-10 py-32 text-center md:px-20"
      >
        <h2 className="text-4xl font-semibold tracking-tight text-slate-900">
          Why CreatorIQ.ai Exists
        </h2>

        <div className="mt-10 text-xl leading-relaxed text-slate-600">
          <p>CreatorIQ.ai was built from a simple belief:</p>

          <p className="mt-5 text-2xl font-medium text-slate-900">
            Every creator should understand what makes their content connect
            with the audience.
          </p>

          <p className="mx-auto mt-6 max-w-3xl">
            We uncover the patterns behind video performance, helping creators
            understand what works, improve their content, and grow with
            confidence.
          </p>
        </div>
      </section>

      <section
        id="help"
        className="scroll-mt-24 mx-auto max-w-7xl px-10 py-32 md:px-20"
      >
        <div className="text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900">
            How We Help Creators
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Turning video data into meaningful insights that help creators
            understand, improve, and grow.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <h3 className="text-2xl font-semibold text-slate-900">
              Analyze Videos
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              Understand why your videos perform well or struggle by analyzing
              hooks, engagement, and audience behavior.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <h3 className="text-2xl font-semibold text-slate-900">
              Compare Performance
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              Compare different videos and discover what changed, what worked,
              and what influenced performance.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
            <h3 className="text-2xl font-semibold text-slate-900">
              Discover Insights
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              Find hidden patterns behind successful content and make smarter
              decisions for future videos.
            </p>
          </div>
        </div>
      </section>
    </GradientBackground>
  );
}
