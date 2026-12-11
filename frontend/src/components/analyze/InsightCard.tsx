import Card from '@/components/ui/card';

type InsightCardProps = {
  insight?: string;
  retentionImpact?: string;
};

export default function InsightCard({
  insight = 'Retention drops nearly 40% at the 0:03 mark. The opening hook creates curiosity, but the promised payoff arrives too late, causing viewers to leave early.',
  retentionImpact = '-40%',
}: InsightCardProps) {
  return (
    <Card className="mt-6 border-amber-200 bg-amber-50">
      <div className="flex items-center gap-2">
        <span className="text-xl">💡</span>
        <p className="font-semibold text-amber-700">Key Insight</p>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-700">{insight}</p>

      <div className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-sm text-slate-700">
        Retention Impact: {retentionImpact}
      </div>
    </Card>
  );
}
