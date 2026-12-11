import { useEffect, useRef, useState } from 'react';
import { api, errorText } from '@/services/api';
type ChatMessage = {
  id: number | string;
  role: 'user' | 'assistant';
  message: string;
};

export function useChat(videoId: string) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    api<{ data: ChatMessage[] }>('/chat/history/' + encodeURIComponent(videoId))
      .then(({ data }) => {
        if (active) setMessages(data);
      })
      .catch((e) => {
        if (active) setError(errorText(e));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [videoId]);

  useEffect(() => {
    if (messages.length)
      chatEndRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
  }, [messages]);

  async function handleSend() {
    const message = question.trim();
    if (!message || busy) return;
    setBusy(true);
    setError('');
    try {
      const { data } = await api<{ data: ChatMessage }>('/chat', {
        video_id: videoId,
        message,
      });
      setMessages((prev) => [
        ...prev,
        { id: 'user-' + data.id, role: 'user', message },
        data,
      ]);
      setQuestion('');
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  return {
    question,
    setQuestion,
    messages,
    chatEndRef,
    handleSend,
    busy,
    error,
  };
}
