import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle, CheckCircle2, Info, Loader2, Lock, ShieldAlert, ShieldQuestion } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { AiNotice, PageHeader } from "@/components/app-shell";
import { ListenButton, MicButton } from "@/components/voice-buttons";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useApp } from "@/lib/app-state";
import { checkFraud } from "@/lib/finsaathi.functions";
import type { RiskLevel } from "@/lib/fraud-rules";
import { KINDS, type Kind } from "@/lib/langs";

const DESC = "Paste an SMS, WhatsApp message, link or payment request and see scam warning signs, a risk level and safe next steps.";

export const Route = createFileRoute("/fraud-check")({
  validateSearch: z.object({ kind: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "AI Fraud Checker — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "AI Fraud Checker — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FraudCheck,
});

const RISK_STYLE: Record<RiskLevel, { box: string; text: string; bar: string; icon: typeof ShieldAlert }> = {
  low: { box: "border-risk-low/40 bg-risk-low-soft", text: "text-risk-low", bar: "bg-risk-low", icon: ShieldQuestion },
  medium: { box: "border-risk-medium/40 bg-risk-medium-soft", text: "text-risk-medium", bar: "bg-risk-medium", icon: AlertTriangle },
  high: { box: "border-risk-high/40 bg-risk-high-soft", text: "text-risk-high", bar: "bg-risk-high", icon: ShieldAlert },
};
const LEVELS: RiskLevel[] = ["low", "medium", "high"];

function FraudCheck() {
  const { t, lang } = useApp();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind: Kind = KINDS.find((k) => k === search.kind) ?? "sms";
  const [text, setText] = useState("");
  const run = useServerFn(checkFraud);
  const check = useMutation({ mutationFn: run });
  const result = check.data;

  const submit = () => {
    if (text.trim().length < 3) {
      toast.error(t.check.tooShort);
      return;
    }
    check.mutate({ data: { text: text.trim(), kind, lang } });
  };

  const style = result ? RISK_STYLE[result.risk] : null;
  const actions = result?.ai?.safe_actions.length ? result.ai.safe_actions : t.check.baseActions;
  const spoken = result
    ? [t.check.risk[result.risk], t.check.riskNote[result.risk], result.ai?.summary ?? "", t.check.actions, ...actions].join(". ")
    : "";

  return (
    <div>
      <PageHeader title={t.check.title} intro={t.check.intro} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <form
          className="grid gap-4 rounded-2xl border bg-card p-5 shadow-soft"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.check.title}>
            {KINDS.map((k) => (
              <Button
                key={k}
                type="button"
                size="sm"
                variant={k === kind ? "default" : "outline"}
                aria-pressed={k === kind}
                onClick={() => void navigate({ to: ".", search: { kind: k }, replace: true })}
              >
                {t.check.kinds[k]}
              </Button>
            ))}
          </div>
          <div className="grid gap-2">
            <label htmlFor="fraud-text" className="font-medium">{t.check.label}</label>
            <Textarea
              id="fraud-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.check.placeholder}
              rows={7}
              maxLength={4000}
              className="text-base"
            />
          </div>
          <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-sm text-muted-foreground">
            <Lock className="mt-0.5 size-4 shrink-0" />
            {t.check.privacy}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit" size="lg" disabled={check.isPending} className="grow sm:grow-0">
              {check.isPending ? <Loader2 className="size-5 animate-spin" /> : <ShieldAlert className="size-5" />}
              {check.isPending ? t.check.analyzing : t.check.analyze}
            </Button>
            <MicButton onText={(s) => setText((prev) => (prev ? `${prev} ${s}` : s))} className="size-11" />
            <Button type="button" variant="ghost" onClick={() => setText(t.check.example)}>
              {t.check.tryExample}
            </Button>
          </div>
        </form>

        <section aria-live="polite" className="grid gap-4">
          {check.isError ? <AiNotice reason="unavailable" /> : null}
          {!result || !style ? (
            <div className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
              <ShieldQuestion className="mx-auto mb-3 size-10 text-primary/60" />
              {t.check.intro}
            </div>
          ) : (
            <>
              <div className={`rounded-2xl border p-5 ${style.box}`}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 sm:flex sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <style.icon className={`size-9 shrink-0 ${style.text}`} />
                    <h2 data-testid="risk-level" data-risk={result.risk} className={`text-2xl font-semibold ${style.text}`}>
                      {t.check.risk[result.risk]}
                    </h2>
                  </div>
                  <ListenButton text={spoken} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-1.5" aria-hidden="true">
                  {LEVELS.map((l, i) => (
                    <span key={l} className={`h-2 rounded-full ${i <= LEVELS.indexOf(result.risk) ? style.bar : "bg-foreground/10"}`} />
                  ))}
                </div>
                <p className="mt-3 font-medium">{t.check.riskNote[result.risk]}</p>
              </div>

              {result.aiFailure ? <AiNotice reason={result.aiFailure} /> : null}

              {result.ai ? (
                <div className="rounded-2xl border bg-card p-5">
                  <h3 className="font-semibold">{t.check.aiTitle}</h3>
                  <p className="mt-2">{result.ai.summary}</p>
                  {result.ai.warning_signs.length > 0 ? (
                    <ul className="mt-3 grid gap-2.5">
                      {result.ai.warning_signs.map((s) => (
                        <li key={s.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                          <AlertTriangle className={`mt-0.5 size-4 shrink-0 ${style.text}`} />
                          <span>
                            <span className="font-medium">{s.title}. </span>
                            <span className="text-muted-foreground">{s.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}

              <div className="rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{t.check.signs}</h3>
                {result.ruleIndicators.length === 0 ? (
                  <p className="mt-2 text-muted-foreground">{t.check.noSigns}</p>
                ) : (
                  <ul className="mt-3 grid gap-2.5">
                    {result.ruleIndicators.map((id) => (
                      <li key={id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                        <span aria-hidden="true" className={`mt-2 size-2 rounded-full ${style.bar}`} />
                        <span>
                          <span className="font-medium">{t.ind[id].t}. </span>
                          <span className="text-muted-foreground">{t.ind[id].d}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl border border-primary/30 bg-primary-soft p-5">
                <h3 className="font-semibold">{t.check.actions}</h3>
                <ul className="mt-3 grid gap-2.5">
                  {actions.map((a) => (
                    <li key={a} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-2xl border bg-card p-5 text-sm">
                <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <p>
                  <span className="font-semibold">{t.check.uncertainty}. </span>
                  <span className="text-muted-foreground">{result.ai?.uncertainty ?? t.check.uncertaintyBase}</span>
                </p>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
