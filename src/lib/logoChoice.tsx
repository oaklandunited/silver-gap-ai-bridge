import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export const LOGO_MARKS = ["measured", "monogram", "keystone", "bridge"] as const;
export type LogoMark = (typeof LOGO_MARKS)[number];

const STORAGE_KEY = "tsg-logo-review";

export function isLogoMark(value: unknown): value is LogoMark {
  return typeof value === "string" && (LOGO_MARKS as readonly string[]).includes(value);
}

type LogoChoiceValue = {
  mark: LogoMark;
  setMark: (mark: LogoMark) => void;
};

const LogoChoiceContext = createContext<LogoChoiceValue | null>(null);

function defaultMark(): LogoMark {
  return import.meta.env.DEV ? "measured" : "bridge";
}

function initialMark(): LogoMark {
  const fallback = defaultMark();
  if (typeof window === "undefined") return fallback;
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (isLogoMark(saved)) return saved;
  } catch {
    // sessionStorage can throw in private mode.
  }
  return fallback;
}

export function LogoChoiceProvider({ children }: { children: ReactNode }) {
  const [mark, setMarkState] = useState<LogoMark>(initialMark);
  const value = useMemo(
    () => ({
      mark,
      setMark: (next: LogoMark) => {
        setMarkState(next);
        try {
          sessionStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore quota or privacy errors. The in-memory choice still updates.
        }
      },
    }),
    [mark],
  );

  return <LogoChoiceContext.Provider value={value}>{children}</LogoChoiceContext.Provider>;
}

export function useLogoChoice(): LogoChoiceValue {
  return useContext(LogoChoiceContext) ?? { mark: defaultMark(), setMark: () => {} };
}
