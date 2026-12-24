import { createContext, useContext, type ReactNode } from "react";

import { defaultSettings, type SiteSettings } from "./settings";

const SiteContext = createContext<SiteSettings>(defaultSettings);

export function SiteProvider({ value, children }: { value: SiteSettings; children: ReactNode }) {
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  return useContext(SiteContext);
}
