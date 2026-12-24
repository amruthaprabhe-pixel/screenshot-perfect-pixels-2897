import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { PageHeader } from "@/components/app-shell";
import { ListenButton } from "@/components/voice-buttons";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useApp } from "@/lib/app-state";
import { QUIZ } from "@/lib/content/quiz";

const DESC = "Practise spotting fake bank calls, UPI payment scams, lottery messages, fake job offers and phishing with instant feedback.";

export const Route = createFileRoute("/simulator")({
  head: () => ({
    meta: [
      { title: "Scam Awareness Simulator — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Scam Awareness Simulator — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Simulator,
});

function Simulator() {
  const { t, lang } = useApp();
  const scenarios = QUIZ[lang];
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const sc = scenarios[index];

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished || !sc) {
    const good = score >= scenarios.length - 1;
    return (
      <div>
        <PageHeader title={t.sim.title} />
        <div className="mx-auto grid max-w-xl gap-4 rounded-2xl border bg-card p-8 text-center shadow-soft">
          <p className="text-muted-foreground">{t.sim.score}</p>
          <p data-testid="quiz-score" className="text-5xl font-semibold tabular-nums text-primary">
            {score} / {scenarios.length}
          </p>
          <p className="text-lg">{good ? t.sim.great : t.sim.okay}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={restart} size="lg">
              <RotateCcw className="size-4" />
              {t.sim.retry}
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/learn" search={{ q: t.learn.topics[11] ?? "" }}>{t.sim.learnMore}</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const answered = picked !== null;
  const isLast = index === scenarios.length - 1;

  return (
    <div>
      <PageHeader title={t.sim.title} intro={t.sim.intro} />
      <div className="mx-auto grid max-w-2xl gap-4">
        <div className="grid gap-2">
          <p className="text-sm font-medium text-muted-foreground">
            {t.sim.scenario} {index + 1} {t.sim.of} {scenarios.length}
          </p>
          <Progress value={((index + (answered ? 1 : 0)) / scenarios.length) * 100} />
        </div>

        <div className="grid gap-3 rounded-2xl border bg-card p-5 shadow-soft">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 text-sm font-semibold text-primary">{sc.kind}</p>
            <ListenButton text={sc.message} />
          </div>
          <p className="rounded-xl bg-secondary px-4 py-3 text-lg text-secondary-foreground">{sc.message}</p>
        </div>

        <fieldset className="grid gap-2.5">
          <legend className="mb-2 font-semibold">{t.sim.question}</legend>
          {sc.options.map((opt, i) => {
            const isCorrect = i === sc.correct;
            const state = !answered ? "idle" : isCorrect ? "right" : i === picked ? "wrong" : "dim";
            const cls =
              state === "right"
                ? "border-risk-low bg-risk-low-soft"
                : state === "wrong"
                  ? "border-risk-high bg-risk-high-soft"
                  : state === "dim"
                    ? "opacity-60"
                    : "hover:border-primary/60 hover:bg-accent";
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => {
                  setPicked(i);
                  if (isCorrect) setScore((s) => s + 1);
                }}
                className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border bg-card px-4 py-3.5 text-left transition-colors ${cls}`}
              >
                <span>{opt}</span>
                {state === "right" ? <CheckCircle2 className="size-5 shrink-0 text-risk-low" /> : null}
                {state === "wrong" ? <XCircle className="size-5 shrink-0 text-risk-high" /> : null}
              </button>
            );
          })}
        </fieldset>

        {answered ? (
          <div role="status" className="grid gap-3 rounded-2xl border bg-card p-5">
            <p className={`font-semibold ${picked === sc.correct ? "text-risk-low" : "text-risk-high"}`}>
              {picked === sc.correct ? t.sim.correct : t.sim.wrong}
            </p>
            <p>{sc.explain}</p>
            <Button
              size="lg"
              className="justify-self-start"
              onClick={() => {
                if (isLast) setFinished(true);
                else {
                  setIndex(index + 1);
                  setPicked(null);
                }
              }}
            >
              {isLast ? t.sim.finish : t.sim.next}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
