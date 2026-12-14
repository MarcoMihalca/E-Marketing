import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CloseIcon } from './Icons';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_PROMPTS = [
  'OLED (PCH-1000) sau Slim (PCH-2000)?',
  'Ce 3 jocuri îmi recomanzi pentru început?',
  'De la ce parteneri pot verifica oferte?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Salut! Sunt asistentul editorial PS Vita (Gemini). Întreabă-mă orice despre diferențele OLED vs. Slim, recomandări de jocuri sau partenerii din România.',
};

function ChatBubbleIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function SendIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

export function VitaAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open && listEndRef.current?.scrollIntoView) {
      listEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const apiMessages = nextMessages
        .filter((m) => m.id !== 'welcome')
        .map(({ role, text: body }) => ({ role, text: body }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error(
          'Asistentul AI rulează pe serverul Docker / Render Web Service (nu pe găzduirea statică GitHub Pages).'
        );
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Nu am putut obține un răspuns acum.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'A apărut o eroare de rețea. Încearcă din nou.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <section
          aria-label="Asistent editorial PlayStation Vita"
          className="mb-3 flex h-[min(540px,calc(100vh-6rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#232A38] bg-[#0A0C10] text-[#F4F5F8] shadow-[0_24px_56px_rgba(0,0,0,0.55)]"
        >
          <header className="flex items-center justify-between border-b border-[#232A38] bg-[#131720] px-4 py-3.5">
            <div>
              <h2 className="font-display text-sm font-bold text-white">
                Asistent PS Vita
              </h2>
              <p className="text-xs text-[#95A0B8]">
                Ghid editorial · Gemini 3.5 Flash Lite
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                launcherRef.current?.focus();
              }}
              aria-label="Închide asistentul PS Vita"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#232A38] text-[#C8D0E0] transition-colors hover:border-white hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </header>

          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#0050FF] text-white'
                      : 'border border-[#232A38] bg-[#131720] text-[#E4E8F1]'
                  }`}
                >
                  {msg.text}
                </p>
              </div>
            ))}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-md border border-[#2C3548] bg-[#131720] px-3 py-1.5 text-left text-xs font-medium text-[#DCE6FF] transition-colors hover:border-[#0050FF] hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <p className="text-xs text-[#95A0B8]">
                Se generează răspunsul...
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-md border border-[#FF6B6B]/40 bg-[#2A1215] px-3 py-2 text-xs text-[#FFD4D4]"
              >
                {error}
              </p>
            )}

            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#232A38] bg-[#131720] p-3"
          >
            <label htmlFor="vita-chat-input" className="sr-only">
              Întrebare despre PlayStation Vita
            </label>
            <input
              ref={inputRef}
              id="vita-chat-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Întreabă despre PS Vita..."
              maxLength={800}
              disabled={loading}
              className="flex-1 rounded-md border border-[#2C3548] bg-[#0A0C10] px-3 py-2 text-sm text-white placeholder:text-[#95A0B8] focus:border-[#0050FF] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Trimite întrebarea"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0050FF] text-white transition-colors hover:bg-[#0040CC] disabled:opacity-40"
            >
              <SendIcon />
            </button>
          </form>
        </section>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? 'Ascunde asistentul PS Vita'
            : 'Deschide asistentul AI PS Vita'
        }
        className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0050FF] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#0040CC]"
      >
        <ChatBubbleIcon className="h-4 w-4" />
        <span>Întreabă AI</span>
      </button>
    </div>
  );
}
