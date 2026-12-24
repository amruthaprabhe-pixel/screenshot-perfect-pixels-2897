import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, GraduationCap, PhoneCall, Route as RouteIcon, Settings, ShieldAlert, ShieldCheck, Target } from "lucide-react";
import { ListenButton } from "@/components/voice-buttons";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-state";

const DESC =
  "FinSaathi AI checks suspicious messages for scam signs, explains money in Kannada, Hindi or English, and helps you plan your month.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FinSaathi AI — Your smart financial safety companion" },
      { name: "description", content: DESC },
      { property: "og:title", content: "FinSaathi AI — Your smart financial safety companion" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, senior } = useApp();
  const modules = [
    { to: "/fraud-check", icon: ShieldAlert, title: t.check.title, desc: t.home.checkDesc },
    { to: "/learn", icon: GraduationCap, title: t.learn.title, desc: t.home.learnDesc },
    { to: "/planner", icon: Calculator, title: t.planner.title, desc: t.home.plannerDesc },
    { to: "/simulator", icon: Target, title: t.sim.title, desc: t.home.simulatorDesc },
    { to: "/path", icon: RouteIcon, title: t.path.title, desc: t.home.pathDesc },
    { to: "/settings", icon: Settings, title: t.settings.title, desc: t.home.settingsDesc },
  ] as const;
  const readAll = [t.home.hello, t.home.intro, t.home.tipsTitle, ...t.home.tips, t.home.helpTitle, ...t.home.helpSteps].join(". ");

  return (
    <div className="grid gap-6">
      <section className="relative overflow-hidden rounded-3xl bg-primary px-6 py-8 text-primary-foreground shadow-soft sm:px-10 sm:py-12">
        <div aria-hidden="true" className="absolute -top-16 -right-10 size-56 rounded-full bg-saffron/25 blur-2xl" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-saffron uppercase">{t.home.hello}</p>
          <h1 className="mt-2 text-3xl font-semibold text-balance sm:text-4xl">{t.tagline}</h1>
          <p className="mt-3 text-lg text-primary-foreground/85">{t.home.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-saffron text-saffron-foreground hover:bg-saffron/90">
              <Link to="/fraud-check">
                <ShieldAlert className="size-5" />
                {t.home.startCheck}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link to="/learn">{t.home.askQuestion}</Link>
            </Button>
          </div>
        </div>
      </section>

      {senior ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border bg-card px-5 py-4">
          <p className="min-w-0 font-medium">{t.home.seniorOn}</p>
          <ListenButton text={readAll} size="lg" />
        </div>
      ) : null}

      <section aria-labelledby="tools">
        <h2 id="tools" className="mb-3 text-xl font-semibold">{t.home.modules}</h2>
        <div className={senior ? "grid gap-3" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"}>
          {(senior ? modules.slice(0, 4) : modules).map((m) => (
            <Link
              key={m.to}
              to={m.to}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-primary/50"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <m.icon className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{m.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{m.desc}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-saffron/50 bg-card p-6">
          <h2 className="text-lg font-semibold">{t.home.beforeTitle}</h2>
          <p className="mt-1.5 text-muted-foreground">{t.home.beforeDesc}</p>
          <Button asChild className="mt-4">
            <Link to="/fraud-check" search={{ kind: "payment" }}>
              {t.home.beforeCta}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ShieldCheck className="size-5 shrink-0 text-primary" />
            {t.home.tipsTitle}
          </h2>
          <ul className="mt-3 grid gap-2.5">
            {t.home.tips.map((tip) => (
              <li key={tip} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1.5 rounded-full bg-saffron" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl border border-risk-high/30 bg-risk-high-soft p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <PhoneCall className="size-5 shrink-0 text-risk-high" />
          {t.home.helpTitle}
        </h2>
        <ol className="mt-3 grid gap-2">
          {t.home.helpSteps.map((s, i) => (
            <li key={s} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span className="grid size-6 place-items-center rounded-full bg-risk-high text-xs font-semibold text-background">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <Button asChild variant="outline" size="lg" className="mt-4 border-risk-high/50 text-risk-high hover:bg-risk-high-soft hover:text-risk-high">
          <a href="tel:1930">
            <PhoneCall className="size-5" />
            1930
          </a>
        </Button>
      </section>

      <p className="text-sm text-muted-foreground lg:hidden">{t.common.eduOnly}</p>
    </div>
  );
}
