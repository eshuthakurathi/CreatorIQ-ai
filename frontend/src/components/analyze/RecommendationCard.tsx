export default function RecommendationCard() {
  return (
    <div
      className="
      mt-5
      rounded-2xl
      border border-green-200
      bg-green-50
      p-6
      "
    >

      <div className="flex items-center gap-2">

        <span className="text-xl">
          🚀
        </span>

        <p className="font-semibold text-green-700">
          Recommendation
        </p>

      </div>


      <p className="mt-4 text-sm leading-6 text-slate-700">
        Introduce the core value proposition within the first
        2 seconds and show the outcome before explaining the process.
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
        Expected Impact: Higher Retention
      </div>


    </div>
  );
}