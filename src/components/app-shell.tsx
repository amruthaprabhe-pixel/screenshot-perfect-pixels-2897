import { Link } from "@tanstack/react-router";
import { Calculator, GraduationCap, Home, Moon, Route as RouteIcon, Settings, ShieldAlert, Sun, Target } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/lib/app-state";
import { LANGS, LANG_NAMES, type Lang } from "@/lib/langs";

const NAV = [
  { to: "/", key: "home", icon: Home },
  { to: "/fraud-check", key: "check", icon: ShieldAlert },
  { to: "/learn", key: "learn", icon: GraduationCap },
  { to: "/planner", key: "planner", icon: Calculator },
  { to: "/simulator", key: "simulator", icon: Target },
  { to: "/path", key: "path", icon: RouteIcon },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { t, lang, dark, setPrefs } = useApp();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5">
            <Logo className="size-9 shrink-0" />
            <span className="truncate text-lg font-semibold tracking-tight">FinSaathi AI</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.slice(1).map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-accent text-accent-foreground" }}
              >
                {t.nav[n.key]}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1.5">
            <Select value={lang} onValueChange={(v) => setPrefs({ lang: v as Lang })}>
              <SelectTrigger className="h-9 w-[7.5rem]" aria-label={t.settings.language}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGS.map((l) => (
                  <SelectItem key={l} value={l}>
                    {LANG_NAMES[l]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.settings.theme}
              aria-pressed={dark}
              onClick={() => setPrefs({ dark: !dark })}
            >
              {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link to="/settings" aria-label={t.nav.settings}>
                <Settings className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-28 lg:pb-12">{children}</main>

      <footer className="hidden border-t lg:block">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-muted-foreground">{t.common.eduOnly}</p>
      </footer>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-background/95 backdrop-blur-md lg:hidden"
      >
        {NAV.slice(0, 5).map((n) => (
          <Link
            key={n.to}
            to={n.to}
            activeOptions={{ exact: n.to === "/" }}
            className="flex min-w-0 flex-col items-center gap-0.5 px-1 py-2.5 text-[0.7rem] font-medium text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <n.icon className="size-5 shrink-0" />
            <span className="max-w-full truncate">{t.nav[n.key]}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 grid gap-3 sm:flex sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
        {intro ? <p className="mt-1.5 max-w-2xl text-muted-foreground">{intro}</p> : null}
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  );
}

export function AiNotice({ reason }: { reason: "credits" | "busy" | "blocked" | "unavailable" }) {
  const { t } = useApp();
  const text =
    reason === "credits"
      ? t.common.aiCredits
      : reason === "busy"
        ? t.common.aiBusy
        : reason === "blocked"
          ? t.common.aiBlocked
          : t.common.aiDown;
  return (
    <div role="status" className="rounded-xl border border-risk-medium/40 bg-risk-medium-soft px-4 py-3 text-sm">
      <span className="font-semibold text-risk-medium">{t.common.limited}. </span>
      {text}
    </div>
  );
}
