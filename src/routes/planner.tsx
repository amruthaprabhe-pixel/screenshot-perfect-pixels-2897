import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { AiNotice, PageHeader } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApp } from "@/lib/app-state";
import { getBudgetAdvice } from "@/lib/finsaathi.functions";
import { calculateEmi, emergencyFund, formatINR, monthsToGoal, summarizeBudget } from "@/lib/money";

const DESC = "Plan your month with a budget planner, EMI calculator, savings goal calculator and emergency fund calculator, with practical suggestions.";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Smart Money Planner — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Smart Money Planner — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Planner,
});

const num = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" inputMode="decimal" min={0} value={value} onChange={(e) => onChange(e.target.value)} className="h-11 text-base" />
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" | undefined }) {
  const color = tone === "bad" ? "text-risk-high" : tone === "good" ? "text-risk-low" : "";
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-semibold tabular-nums ${color}`}>{value}</p>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 rounded-2xl border bg-card p-5 shadow-soft">{children}</div>;
}

function Planner() {
  const { t } = useApp();
  return (
    <div>
      <PageHeader title={t.planner.title} intro={t.planner.intro} />
      <Tabs defaultValue="budget">
        <TabsList className="h-auto flex-wrap justify-start">
          <TabsTrigger value="budget">{t.planner.tabs.budget}</TabsTrigger>
          <TabsTrigger value="emi">{t.planner.tabs.emi}</TabsTrigger>
          <TabsTrigger value="goal">{t.planner.tabs.goal}</TabsTrigger>
          <TabsTrigger value="emergency">{t.planner.tabs.emergency}</TabsTrigger>
        </TabsList>
        <TabsContent value="budget" className="mt-5"><Budget /></TabsContent>
        <TabsContent value="emi" className="mt-5"><Emi /></TabsContent>
        <TabsContent value="goal" className="mt-5"><Goal /></TabsContent>
        <TabsContent value="emergency" className="mt-5"><Emergency /></TabsContent>
      </Tabs>
      <p className="mt-6 text-sm text-muted-foreground">{t.common.eduOnly}</p>
    </div>
  );
}

function Budget() {
  const { t, lang, income, setIncome, expenses, setExpenses } = useApp();
  const cats = t.planner.cats;
  const catKeys = Object.keys(cats) as (keyof typeof cats)[];
  const label = (c: string) => catKeys.find((k) => k === c) ? cats[c as keyof typeof cats] : c;

  const totals = new Map<string, number>();
  for (const e of expenses) totals.set(e.category, (totals.get(e.category) ?? 0) + num(e.amount));
  const rows = [...totals.entries()].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((s, [, v]) => s + v, 0);
  const s = summarizeBudget(num(income), total);
  const hasNumbers = s.income > 0;

  const run = useServerFn(getBudgetAdvice);
  const advice = useMutation({ mutationFn: run });
  const res = advice.data;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Panel>
        <Field id="income" label={t.planner.income} value={income} onChange={setIncome} />
        <div className="grid gap-2">
          <p className="font-medium">{t.planner.expenses}</p>
          {expenses.map((e, i) => (
            <div key={e.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,7rem)_auto] gap-2">
              <Select value={e.category} onValueChange={(v) => setExpenses((prev) => prev.map((x) => (x.id === e.id ? { ...x, category: v } : x)))}>
                <SelectTrigger className="h-11" aria-label={`${t.planner.category} ${i + 1}`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {catKeys.map((k) => (
                    <SelectItem key={k} value={k}>{cats[k]}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                type="number"
                inputMode="decimal"
                min={0}
                value={e.amount}
                aria-label={`${t.planner.amount} ${i + 1}`}
                placeholder="₹"
                onChange={(ev) => setExpenses((prev) => prev.map((x) => (x.id === e.id ? { ...x, amount: ev.target.value } : x)))}
                className="h-11 text-base"
              />
              <Button type="button" variant="ghost" size="icon" className="size-11" aria-label={`${t.planner.remove} ${i + 1}`} onClick={() => setExpenses((prev) => prev.filter((x) => x.id !== e.id))}>
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            className="justify-self-start"
            disabled={expenses.length >= 20}
            onClick={() => setExpenses((prev) => [...prev, { id: Math.max(0, ...prev.map((x) => x.id)) + 1, category: "other", amount: "" }])}
          >
            <Plus className="size-4" />
            {t.planner.add}
          </Button>
        </div>
      </Panel>

      <div className="grid gap-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label={t.planner.totalExpenses} value={formatINR(s.expenses)} />
          <Stat label={t.planner.balance} value={formatINR(s.balance)} tone={s.overspent ? "bad" : hasNumbers ? "good" : undefined} />
          <Stat label={t.planner.savingsRate} value={`${Math.round(s.savingsRate * 100)}%`} />
        </div>
        {s.overspent ? (
          <p role="alert" className="rounded-xl border border-risk-high/40 bg-risk-high-soft px-4 py-3 font-medium text-risk-high">{t.planner.overspent}</p>
        ) : null}

        {rows.length > 0 ? (
          <Panel>
            <h2 className="font-semibold">{t.planner.breakdown}</h2>
            <ul className="grid gap-3">
              {rows.map(([c, v]) => (
                <li key={c}>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 text-sm">
                    <span className="truncate">{label(c)}</span>
                    <span className="tabular-nums">{formatINR(v)} · {Math.round((v / total) * 100)}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-muted">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${(v / total) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        ) : null}

        {hasNumbers ? (
          <Panel>
            <h2 className="font-semibold">{t.planner.guide}</h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              {([["needs", s.suggested.needs], ["wants", s.suggested.wants], ["savings", s.suggested.savings]] as const).map(([k, v]) => (
                <div key={k} className="rounded-xl bg-primary-soft p-3">
                  <p className="text-sm text-muted-foreground">{t.planner[k]}</p>
                  <p className="font-semibold tabular-nums">{formatINR(v)}</p>
                </div>
              ))}
            </div>
          </Panel>
        ) : null}

        <Panel>
          <Button
            size="lg"
            disabled={advice.isPending}
            onClick={() => {
              if (!hasNumbers) {
                toast.error(t.planner.needIncome);
                return;
              }
              advice.mutate({
                data: { income: s.income, expenses: rows.map(([c, v]) => ({ category: label(c), amount: v })), lang },
              });
            }}
          >
            {advice.isPending ? <Loader2 className="size-5 animate-spin" /> : <Sparkles className="size-5" />}
            {advice.isPending ? t.planner.gettingAdvice : t.planner.getAdvice}
          </Button>
          {advice.isError ? <AiNotice reason="unavailable" /> : null}
          {res && !res.ok ? <AiNotice reason={res.reason} /> : null}
          {res?.ok ? (
            <div className="grid gap-3">
              <h2 className="font-semibold">{t.planner.adviceTitle}</h2>
              <p>{res.advice.summary}</p>
              <ul className="grid list-disc gap-1.5 pl-5">{res.advice.tips.map((x) => <li key={x}>{x}</li>)}</ul>
              <h3 className="font-semibold">{t.planner.habitsTitle}</h3>
              <ul className="grid list-disc gap-1.5 pl-5">{res.advice.habits.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ) : (
            <div className="grid gap-2">
              <h2 className="font-semibold">{t.planner.habitsTitle}</h2>
              <ul className="grid list-disc gap-1.5 pl-5">{t.planner.builtIn.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

function Emi() {
  const { t } = useApp();
  const [p, setP] = useState("100000");
  const [r, setR] = useState("12");
  const [n, setN] = useState("12");
  const res = calculateEmi(num(p), num(r), Math.round(num(n)));
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Panel>
        <Field id="loan" label={t.planner.loan} value={p} onChange={setP} />
        <Field id="rate" label={t.planner.rate} value={r} onChange={setR} />
        <Field id="tenure" label={t.planner.tenure} value={n} onChange={setN} />
      </Panel>
      <div className="grid gap-3">
        <Stat label={t.planner.emi} value={formatINR(res.emi)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label={t.planner.totalInterest} value={formatINR(res.totalInterest)} />
          <Stat label={t.planner.totalPayment} value={formatINR(res.totalPayment)} />
        </div>
        <p className="text-sm text-muted-foreground">{t.planner.emiNote}</p>
      </div>
    </div>
  );
}

function Goal() {
  const { t } = useApp();
  const [target, setTarget] = useState("50000");
  const [saved, setSaved] = useState("5000");
  const [monthly, setMonthly] = useState("6000");
  const months = monthsToGoal(num(target), num(saved), num(monthly));
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Panel>
        <Field id="goal-target" label={t.planner.goalTarget} value={target} onChange={setTarget} />
        <Field id="goal-saved" label={t.planner.goalSaved} value={saved} onChange={setSaved} />
        <Field id="goal-monthly" label={t.planner.goalMonthly} value={monthly} onChange={setMonthly} />
      </Panel>
      <div className="grid gap-3">
        <Stat
          label={t.planner.goalMonths}
          value={months === null ? "—" : months === 0 ? "0" : `${months} ${t.planner.months}`}
        />
        <p className="text-sm text-muted-foreground">
          {months === null ? t.planner.goalNever : months === 0 ? t.planner.goalDone : t.planner.goalNote}
        </p>
      </div>
    </div>
  );
}

function Emergency() {
  const { t } = useApp();
  const [essentials, setEssentials] = useState("14000");
  const [cover, setCover] = useState("6");
  const [saved, setSaved] = useState("0");
  const res = emergencyFund(num(essentials), num(cover), num(saved));
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Panel>
        <Field id="ef-essentials" label={t.planner.essentials} value={essentials} onChange={setEssentials} />
        <Field id="ef-cover" label={t.planner.cover} value={cover} onChange={setCover} />
        <Field id="ef-saved" label={t.planner.efSaved} value={saved} onChange={setSaved} />
      </Panel>
      <div className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label={t.planner.efTarget} value={formatINR(res.target)} />
          <Stat label={t.planner.efGap} value={formatINR(res.gap)} />
        </div>
        <p className="text-sm text-muted-foreground">{t.planner.efNote}</p>
      </div>
    </div>
  );
}
