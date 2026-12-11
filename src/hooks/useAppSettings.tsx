// src/hooks/useAppSettings.tsx



import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { defaultSettings } from "../constants/theme";
import { db } from "../db/database";
import { appSettings } from "../db/schema";

export type AppSettings = {
  highContrast: boolean;
  dataSaver: boolean;
  textSize: "default" | "large";
};

type SettingsContextType = {
  settings: AppSettings;
  loading: boolean;
  updateSetting: (
    key: keyof AppSettings,
    value: boolean | "default" | "large"
  ) => Promise<void>;
};

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

export function AppSettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, setSettings] = useState<AppSettings>({
    highContrast: defaultSettings.highContrast,
    dataSaver: defaultSettings.dataSaver,
    textSize: defaultSettings.textSize,
  });

  const [loading, setLoading] = useState(true);

  const loadSettings = useCallback(async () => {
    try {
      const database = await db;
      const rows = await database.select().from(appSettings);

      const saved = Object.fromEntries(
        rows.map((row) => [row.key, row.value])
      );

      setSettings({
        highContrast: saved.highContrast === "true",
        dataSaver: saved.dataSaver === "true",
        textSize: saved.textSize === "large" ? "large" : "default",
      });
    } catch (error) {
      console.log("SETTINGS LOAD ERROR:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  
const updateSetting = useCallback(
  async (
    key: keyof AppSettings,
    value: boolean | "default" | "large"
  ) => {
    // Update the screen immediately
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));

    // Save the setting to SQLite
    try {
      const database = await db;

      await database
        .insert(appSettings)
        .values({ key, value: String(value) })
        .onConflictDoUpdate({
          target: appSettings.key,
          set: { value: String(value) },
        });
    } catch (error) {
      console.log("SETTINGS SAVE ERROR:", error);
    }
  },
  []
);


  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  return (
  <>
    <SettingsContext.Provider
      value={{ settings, loading, updateSetting }}
    >
      {children}
    </SettingsContext.Provider>
  </>
);
}

export function useAppSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      "useAppSettings must be used inside AppSettingsProvider"
    );
  }

  return context;
}
