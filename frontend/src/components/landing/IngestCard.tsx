import Link from 'next/link';
import Card from '@/components/ui/card';

export default function IngestCard() {
  return (
    <Card className="mx-auto mt-14 flex w-full max-w-2xl justify-center rounded-3xl border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
      <Link
        href="/analyze"
        className="rounded-xl bg-[#F5F1E8] px-6 py-3 font-medium text-[#0A0A0C] transition-opacity hover:opacity-90"
      >
        Analyze Video
      </Link>
    </Card>
  );
}
