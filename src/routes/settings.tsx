import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { PageHeader } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useApp } from "@/lib/app-state";
import { LANGS, LANG_NAMES, LEVELS } from "@/lib/langs";

const DESC = "Choose Kannada, Hindi or English, turn on large-text senior citizen mode, switch light and dark theme, and read the privacy notice.";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Profile & Settings — FinSaathi AI" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Profile & Settings — FinSaathi AI" },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SettingsPage,
});

function Row({ title, desc, children }: { title: string; desc?: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 rounded-2xl border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="min-w-0">
        <p className="font-semibold">{title}</p>
        {desc ? <p className="text-sm text-muted-foreground">{desc}</p> : null}
      </div>
      {children}
    </div>
  );
}

function SettingsPage() {
  const { t, lang, level, senior, dark, setPrefs } = useApp();
  return (
    <div>
      <PageHeader title={t.settings.title} />
      <div className="mx-auto grid max-w-2xl gap-3">
        <Row title={t.settings.language} desc={t.settings.languageDesc}>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.settings.language}>
            {LANGS.map((l) => (
              <Button key={l} variant={l === lang ? "default" : "outline"} aria-pressed={l === lang} onClick={() => setPrefs({ lang: l })}>
                {LANG_NAMES[l]}
              </Button>
            ))}
          </div>
        </Row>
        <Row title={t.settings.senior} desc={t.settings.seniorDesc}>
          <Switch checked={senior} onCheckedChange={(v) => setPrefs({ senior: v })} aria-label={t.settings.senior} />
        </Row>
        <Row title={t.settings.theme} desc={t.settings.themeDesc}>
          <Switch checked={dark} onCheckedChange={(v) => setPrefs({ dark: v })} aria-label={t.settings.theme} />
        </Row>
        <Row title={t.settings.level}>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.settings.level}>
            {LEVELS.map((l) => (
              <Button key={l} size="sm" variant={l === level ? "default" : "outline"} aria-pressed={l === level} onClick={() => setPrefs({ level: l })}>
                {t.learn.levels[l]}
              </Button>
            ))}
          </div>
        </Row>
        <section className="rounded-2xl border bg-card p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="size-5 shrink-0 text-primary" />
            {t.settings.privacyTitle}
          </h2>
          <ul className="mt-3 grid list-disc gap-2 pl-5">
            {t.settings.privacy.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
