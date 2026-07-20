type VideoInputProps = {
  url: string;
  setUrl: (url: string) => void;
  status: "idle" | "loading" | "success" | "error";
  handleAnalyze: () => void;
};


export default function VideoInput({
  url,
  setUrl,
  status,
  handleAnalyze,
}: VideoInputProps) {

  return (
    <div className="mt-10 w-full max-w-3xl">

      <div className="flex flex-col gap-3 sm:flex-row">

        <input
          value={url}
          disabled={status === "loading"}
          onChange={(e) => {

            setUrl(e.target.value);

          }}

          placeholder="Paste a YouTube, Reels, TikTok, or Shorts link..."

          className="
          flex-1
          rounded-xl
          border border-slate-200
          bg-white
          px-4 py-3
          text-slate-900
          placeholder:text-slate-400
          focus:outline-none
          focus:ring-2
          focus:ring-[#FF5A36]/50
          disabled:opacity-50
          "
        />


        <button
          type="button"
          disabled={status === "loading"}
          onClick={handleAnalyze}

          className="
          rounded-xl
          bg-slate-900
          px-6 py-3
          font-medium
          text-white
          transition-opacity
          hover:opacity-90
          disabled:opacity-50
          "
        >

          {status === "loading"
            ? "Analyzing..."
            : "Analyze Video"}

        </button>


      </div>

    </div>
  );
}