export default function PricingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Choose Your Plan
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Analyze videos smarter, uncover winning content patterns, and
            accelerate your creator growth with AI-powered insights.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {/* Free */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Free</h2>

            <p className="mt-4 text-4xl font-bold text-slate-900">
              ₹0
              <span className="text-base font-normal text-slate-500">
                /month
              </span>
            </p>

            <p className="mt-3 text-sm text-slate-600">
              Perfect for exploring CreatorIQ.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li>✓ 5 video analyses / month</li>
              <li>✓ 20 AI chat messages / day</li>
              <li>✓ Basic video insights</li>
              <li>✓ Community support</li>
            </ul>

            <button className="mt-8 w-full rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-800 transition hover:bg-slate-50">
              Current Plan
            </button>
          </div>

          {/* Pro Monthly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              Pro Monthly
            </h2>

            <p className="mt-4 text-4xl font-bold text-slate-900">
              ₹499
              <span className="text-base font-normal text-slate-500">
                /month
              </span>
            </p>

            <p className="mt-3 text-sm text-slate-600">
              For creators who consistently analyze content.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li>✓ Unlimited video analyses</li>
              <li>✓ Unlimited AI chat</li>
              <li>✓ Advanced insights</li>
              <li>✓ Competitor comparisons</li>
              <li>✓ Priority processing</li>
            </ul>

            <button className="mt-8 w-full rounded-lg bg-slate-900 px-4 py-2 font-medium text-white transition hover:bg-slate-800">
              Upgrade to Pro
            </button>
          </div>

          {/* Pro Yearly */}
          <div className="relative rounded-2xl border-2 border-violet-500 bg-white p-8 shadow-lg">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-3 py-1 text-xs font-medium text-white">
              Most Popular
            </div>

            <h2 className="text-xl font-semibold text-slate-900">
              Pro Yearly
            </h2>

            <p className="mt-4 text-4xl font-bold text-slate-900">
              ₹3,999
              <span className="text-base font-normal text-slate-500">
                /year
              </span>
            </p>

            <p className="mt-2 text-sm font-medium text-green-600">
              Save ₹1,989 compared to monthly billing
            </p>

            <p className="mt-3 text-sm text-slate-600">
              Best value for serious creators.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li>✓ Everything in Pro Monthly</li>
              <li>✓ Unlimited video analyses</li>
              <li>✓ Unlimited AI chat</li>
              <li>✓ Priority support</li>
              <li>✓ Early feature access</li>
            </ul>

            <button className="mt-8 w-full rounded-lg bg-violet-600 px-4 py-2 font-medium text-white transition hover:bg-violet-700">
              Upgrade Yearly
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}