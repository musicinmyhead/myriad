import { createContext, useContext, type FunctionComponent, type ReactNode } from "react";
import { type MyriadPlayerSettings } from "@myriad/shared";

const PlayerSettingsContext = createContext<MyriadPlayerSettings | undefined>(undefined);

export const PlayerSettingsProvider: FunctionComponent<{ config: MyriadPlayerSettings; children: ReactNode }> = ({
  config,
  children,
}) => {
  return <PlayerSettingsContext.Provider value={config}>{children}</PlayerSettingsContext.Provider>;
};

export function usePlayerSettings(): MyriadPlayerSettings {
  const ctx = useContext(PlayerSettingsContext);
  if (!ctx) { throw new Error("usePlayerSettings must be used within a PlayerSettingsProvider"); }
  return ctx;
}

export function useOptionalPlayerSettings(): MyriadPlayerSettings | undefined {
  return useContext(PlayerSettingsContext);
}