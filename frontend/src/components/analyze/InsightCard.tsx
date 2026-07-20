export default function InsightCard() {
  return (
    <div
      className="
      mt-6
      rounded-2xl
      border border-amber-200
      bg-amber-50
      p-6
      "
    >

      <div className="flex items-center gap-2">

        <span className="text-xl">
          💡
        </span>

        <p className="font-semibold text-amber-700">
          Key Insight
        </p>

      </div>


      <p className="mt-4 text-sm leading-6 text-slate-700">
        Retention drops nearly 40% at the 0:03 mark.
        The opening hook creates curiosity, but the promised
        payoff arrives too late, causing viewers to leave early.
      </p>


      <div
        className="
        mt-5
        inline-flex
        rounded-full
        bg-white
        px-4
        py-2
        text-sm
        text-slate-700
        "
      >
        Retention Impact: -40%
      </div>


    </div>
  );
}