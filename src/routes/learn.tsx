import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, RotateCcw, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { AiNotice, PageHeader } from "@/components/app-shell";
import { ListenButton, MicButton } from "@/components/voice-buttons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useApp } from "@/lib/app-state";
import { askAssistant } from "@/lib/finsaathi.functions";
import { LEVELS } from "@/lib/langs";

const DESC = "Ask about UPI, savings, deposits, loans, credit scores, budgeting and scams. Simple answers in Kannada, Hindi or English at your level.";

export const Route = createFileRoute("/learn")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Financial Literacy Assistant — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Financial Literacy Assistant — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Learn,
});

interface Msg {
  role: "user" | "assistant";
  content: string;
}

function Learn() {
  const { t, lang, level, setPrefs } = useApp();
  const { q } = Route.useSearch();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState(q?.slice(0, 500) ?? "");
  const [failure, setFailure] = useState<"credits" | "busy" | "blocked" | "unavailable" | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const ask = useServerFn(askAssistant);
  const chat = useMutation({
    mutationFn: ask,
    onSuccess: (res) => {
      if (res.ok) setMessages((prev) => [...prev, { role: "assistant", content: res.text }]);
      else setFailure(res.reason);
    },
    onError: () => setFailure("unavailable"),
  });

  useEffect(() => {
    if (messages.length > 0) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, chat.isPending]);

  const send = (raw: string) => {
    const content = raw.trim().slice(0, 3000);
    if (!content || chat.isPending) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setFailure(null);
    chat.mutate({ data: { messages: next.slice(-10), level, lang } });
  };

  return (
    <div>
      <PageHeader title={t.learn.title} intro={t.learn.intro}>
        <Button variant="outline" size="sm" onClick={() => { setMessages([]); setFailure(null); }} disabled={messages.length === 0}>
          <RotateCcw className="size-4" />
          {t.learn.clear}
        </Button>
      </PageHeader>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="grid gap-4">
          <div className="grid gap-3 rounded-2xl border bg-card p-4 shadow-soft sm:p-5">
            <div className="grid max-h-[55vh] min-h-64 content-start gap-3 overflow-y-auto pr-1" aria-live="polite">
              <Bubble role="assistant" text={t.learn.welcome} />
              {messages.map((m, i) => (
                <Bubble key={i} role={m.role} text={m.content} />
              ))}
              {chat.isPending ? (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  {t.learn.thinking}
                </p>
              ) : null}
              <div ref={endRef} />
            </div>
            {failure ? <AiNotice reason={failure} /> : null}
            <form
              className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.learn.placeholder}
                aria-label={t.learn.placeholder}
                maxLength={3000}
                className="h-11 text-base"
              />
              <MicButton onText={(s) => setInput(s)} className="size-11" />
              <Button type="submit" size="icon" className="size-11" disabled={chat.isPending || !input.trim()} aria-label={t.common.send}>
                <Send className="size-4" />
              </Button>
            </form>
          </div>
          <p className="text-sm text-muted-foreground">{t.common.eduOnly}</p>
        </div>

        <aside className="grid gap-5">
          <div>
            <h2 className="mb-2 text-sm font-semibold text-muted-foreground">{t.learn.level}</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label={t.learn.level}>
              {LEVELS.map((l) => (
                <Button key={l} size="sm" variant={l === level ? "default" : "outline"} aria-pressed={l === level} onClick={() => setPrefs({ level: l })}>
                  {t.learn.levels[l]}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-2 text-sm font-semibold text-muted-foreground">{t.learn.topicsTitle}</h2>
            <div className="flex flex-wrap gap-2 lg:grid">
              {t.learn.topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => send(topic)}
                  disabled={chat.isPending}
                  className="rounded-xl border bg-card px-3 py-2 text-left text-sm transition-colors hover:border-primary/50 hover:bg-accent disabled:opacity-60"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Bubble({ role, text }: { role: "user" | "assistant"; text: string }) {
  if (role === "user") {
    return (
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground">
        {text}
      </div>
    );
  }
  return (
    <div className="mr-auto grid max-w-[92%] gap-2">
      <div className="rounded-2xl rounded-bl-md bg-secondary px-4 py-3 whitespace-pre-wrap text-secondary-foreground">{text}</div>
      <div>
        <ListenButton text={text} />
      </div>
    </div>
  );
}
