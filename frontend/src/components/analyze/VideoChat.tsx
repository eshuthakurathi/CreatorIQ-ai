"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function VideoChat() {

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "I have analyzed this video. Ask me anything about its performance, engagement, hooks, retention, or audience behavior.",
    },
  ]);


  const chatEndRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);



  function handleSend() {

    if (!question.trim()) return;


    const userMessage: Message = {
      role: "user",
      content: question,
    };


    let aiResponse: Message = {
      role: "assistant",
      content:
        "This is a demo response. Later this will come from the AI backend.",
    };


    const q = question.toLowerCase();


    if (q.includes("perform")) {

      aiResponse.content =
        "This video performed well because the first 5 seconds created curiosity and maintained strong audience retention.";

    } 
    
    else if (q.includes("strongest")) {

      aiResponse.content =
        "The strongest part was the opening hook. Viewers stayed engaged during the first 15 seconds.";

    } 
    
    else if (q.includes("improve")) {

      aiResponse.content =
        "Try introducing the value proposition earlier and use more visual pattern interruptions.";

    }


    setMessages((prev) => [
      ...prev,
      userMessage,
      aiResponse,
    ]);


    setQuestion("");

  }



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
        Explore hooks, retention, audience behavior, and improvements.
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

        {messages.map((message, index) => (

          <div
            key={index}
            className={`
              rounded-2xl
              px-4
              py-3
              text-sm
              leading-6

              ${
                message.role === "user"
                ? "ml-auto max-w-[80%] bg-slate-900 text-white"
                : "max-w-[80%] border border-slate-200 bg-white text-slate-900"
              }
            `}
          >

            {message.content}

          </div>

        ))}


        <div ref={chatEndRef} />

      </div>



      <div className="mt-4 flex gap-2">


        <input
          value={question}
          onChange={(e)=>setQuestion(e.target.value)}

          onKeyDown={(e)=>{
            if(e.key==="Enter"){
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
          onClick={handleSend}

          className="
          rounded-2xl
          bg-slate-900
          px-5
          py-3
          text-white
          "
        >
          Send
        </button>


      </div>


    </div>

  );
}