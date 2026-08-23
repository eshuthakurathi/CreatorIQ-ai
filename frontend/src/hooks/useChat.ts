import { useEffect, useRef, useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function useChat() {
  const [question, setQuestion] = useState('');

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'I have analyzed this video. Ask me anything about its performance, engagement, hooks, retention, or audience behavior.',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    });
  }, [messages]);

  function handleSend() {
    if (!question.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: question,
    };

    const aiResponse: Message = {
      role: 'assistant',
      content:
        'This is a demo response. Later this will come from the AI backend.',
    };

    const q = question.toLowerCase();

    if (q.includes('perform')) {
      aiResponse.content =
        'This video performed well because the first 5 seconds created curiosity and maintained strong audience retention.';
    } else if (q.includes('strongest')) {
      aiResponse.content =
        'The strongest part was the opening hook. Viewers stayed engaged during the first 15 seconds.';
    } else if (q.includes('improve')) {
      aiResponse.content =
        'Try introducing the value proposition earlier and use more visual pattern interruptions.';
    }

    setMessages((prev) => [...prev, userMessage, aiResponse]);

    setQuestion('');
  }

  return {
    question,
    setQuestion,
    messages,
    chatEndRef,
    handleSend,
  };
}
