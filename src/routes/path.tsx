import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Check } from "lucide-react";
import { PageHeader } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useApp } from "@/lib/app-state";
import { PATHS } from "@/lib/content/path";
import { LEVELS } from "@/lib/langs";

const DESC = "A step-by-step financial learning journey for beginners, intermediate and advanced learners, from understanding money to spotting scams.";

export const Route = createFileRoute("/path")({
  head: () => ({
    meta: [
      { title: "My Learning Path — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "My Learning Path — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LearningPath,
});

function LearningPath() {
  const { t, lang, level, setPrefs, doneSteps, toggleStep } = useApp();
  const steps = PATHS[lang][level];
  const doneCount = steps.filter((_, i) => doneSteps[`${level}-${i}`]).length;

  return (
    <div>
      <PageHeader title={t.path.title} intro={t.path.intro} />
      <div className="mx-auto grid max-w-2xl gap-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.settings.level}>
          {LEVELS.map((l) => (
            <Button key={l} variant={l === level ? "default" : "outline"} aria-pressed={l === level} onClick={() => setPrefs({ level: l })}>
              {t.learn.levels[l]}
            </Button>
          ))}
        </div>
        <div className="grid gap-2">
          <p className="text-sm font-medium text-muted-foreground">
            {t.path.progress}: {doneCount} / {steps.length}
          </p>
          <Progress value={(doneCount / steps.length) * 100} />
          {doneCount === steps.length ? <p className="font-medium text-risk-low">{t.path.complete}</p> : null}
        </div>
        <ol className="grid gap-3">
          {steps.map((step, i) => {
            const key = `${level}-${i}`;
            const done = doneSteps[key] === true;
            return (
              <li key={key} className="grid gap-3 rounded-2xl border bg-card p-5 shadow-soft sm:grid-cols-[auto_minmax(0,1fr)]">
                <span className={`grid size-10 place-items-center rounded-full font-semibold ${done ? "bg-risk-low text-background" : "bg-primary-soft text-primary"}`}>
                  {done ? <Check className="size-5" /> : i + 1}
                </span>
                <div className="grid min-w-0 gap-3">
                  <p className="text-lg font-medium">{step}</p>
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm">
                      <Link to="/learn" search={{ q: `${t.path.ask} ${step}` }}>
                        <BookOpen className="size-4" />
                        {t.path.learn}
                      </Link>
                    </Button>
                    <Button size="sm" variant={done ? "secondary" : "outline"} aria-pressed={done} onClick={() => toggleStep(key)}>
                      <Check className="size-4" />
                      {done ? t.path.done : t.path.markDone}
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
