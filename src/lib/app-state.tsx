import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DICTS, type Dict } from "./i18n";
import { LANGS, LEVELS, type Lang, type Level } from "./langs";

export interface Expense {
  id: number;
  category: string;
  amount: string;
}

interface Prefs {
  lang: Lang;
  level: Level;
  senior: boolean;
  dark: boolean;
}

interface AppState extends Prefs {
  t: Dict;
  setPrefs: (p: Partial<Prefs>) => void;
  // Session-only data: lost when the page is closed.
  income: string;
  setIncome: (v: string) => void;
  expenses: Expense[];
  setExpenses: (updater: (prev: Expense[]) => Expense[]) => void;
  doneSteps: Record<string, boolean>;
  toggleStep: (key: string) => void;
}

const DEFAULTS: Prefs = { lang: "en", level: "beginner", senior: false, dark: false };
const KEY = "finsaathi-prefs";
const Ctx = createContext<AppState | null>(null);

function readPrefs(): Prefs {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "{}");
    if (typeof raw !== "object" || raw === null) return DEFAULTS;
    const r = raw as Record<string, unknown>;
    const lang = LANGS.find((l) => l === r["lang"]) ?? DEFAULTS.lang;
    const level = LEVELS.find((l) => l === r["level"]) ?? DEFAULTS.level;
    return { lang, level, senior: r["senior"] === true, dark: r["dark"] === true };
  } catch {
    return DEFAULTS;
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefsState] = useState<Prefs>(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [income, setIncome] = useState("");
  const [expenses, setExpensesState] = useState<Expense[]>([
    { id: 1, category: "rent", amount: "" },
    { id: 2, category: "food", amount: "" },
  ]);
  const [doneSteps, setDoneSteps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setPrefsState(readPrefs());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const root = document.documentElement;
    root.classList.toggle("dark", prefs.dark);
    root.classList.toggle("senior", prefs.senior);
    root.lang = prefs.lang;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch {
      // Storage can be unavailable (private mode); preferences then last for this visit.
    }
  }, [prefs, loaded]);

  const setPrefs = useCallback((p: Partial<Prefs>) => setPrefsState((prev) => ({ ...prev, ...p })), []);
  const setExpenses = useCallback(
    (updater: (prev: Expense[]) => Expense[]) => setExpensesState(updater),
    [],
  );
  const toggleStep = useCallback(
    (key: string) => setDoneSteps((prev) => ({ ...prev, [key]: !prev[key] })),
    [],
  );

  const value = useMemo<AppState>(
    () => ({
      ...prefs,
      t: DICTS[prefs.lang],
      setPrefs,
      income,
      setIncome,
      expenses,
      setExpenses,
      doneSteps,
      toggleStep,
    }),
    [prefs, setPrefs, income, expenses, setExpenses, doneSteps, toggleStep],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppStateProvider");
  return v;
}
