'use client';

import { useChat } from '@/hooks/useChat';

export default function VideoChat({ videoId }: { videoId: string }) {
  const {
    question,
    setQuestion,
    messages,
    chatEndRef,
    handleSend,
    busy,
    error,
  } = useChat(videoId);

  return (
    <div
      className="
      sticky
      top-6
      rounded-2xl
      border border-slate-200
      bg-slate-50
      p-5
      "
    >
      <h3 className="text-lg font-semibold text-slate-900">
        Ask anything about this video
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Ask about the transcript, topics, and takeaways.
      </p>

      <div
        className="
        mt-4
        max-h-96
        space-y-3
        overflow-y-auto
        pr-2
        "
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`
              rounded-2xl
              px-4
              py-3
              text-sm
              leading-6

              ${
                message.role === 'user'
                  ? 'ml-auto max-w-[80%] bg-slate-900 text-white'
                  : 'max-w-[80%] border border-slate-200 bg-white text-slate-900'
              }
            `}
          >
            {message.message}
          </div>
        ))}

        <div ref={chatEndRef} />
      </div>

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}
      <div className="mt-4 flex gap-2">
        <input
          disabled={busy}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}

          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSend();
            }
          }}

          placeholder="Ask anything about this video..."

          className="
          flex-1
          rounded-2xl
          border border-slate-200
          bg-white
          px-4
          py-3
          text-slate-900
          focus:outline-none
          focus:ring-2
          focus:ring-slate-300
          "
        />

        <button
          disabled={busy || !question.trim()}
          onClick={handleSend}

          className="
          rounded-2xl
          bg-slate-900
          px-5
          py-3
          text-white
          "
        >
          {busy ? 'Please wait?' : 'Send'}
        </button>
      </div>
    </div>
  );
}
