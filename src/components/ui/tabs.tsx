import * as React from "react";
import { cn, type ArbsKitTheme } from "@/lib/utils";

interface TabsContextValue {
  value: string;
  setValue: (val: string) => void;
  kit: ArbsKitTheme;
}

const TabsContext = React.createContext<TabsContextValue | null>(null);

export interface TabsProps {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
  kit?: ArbsKitTheme;
  children: React.ReactNode;
  className?: string;
}

export function Tabs({
  value,
  defaultValue,
  onValueChange,
  kit = "hud",
  children,
  className,
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  const setValue = (val: string) => {
    if (value === undefined) setInternal(val);
    onValueChange?.(val);
  };

  return (
    <TabsContext.Provider value={{ value: current, setValue, kit }}>
      <div className={cn("flex w-full flex-col gap-3", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(TabsContext);
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex flex-wrap items-center gap-1",
        ctx?.kit === "hud"
          ? "border-b border-white/15 pb-1"
          : "rounded-lg border border-white/10 bg-black/30 p-1",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(TabsContext);
  if (!ctx) throw new Error("TabsTrigger must be used inside Tabs");
  const active = ctx.value === value;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => ctx.setValue(value)}
      className={cn(
        "cursor-pointer px-3 py-1.5 text-sm font-medium transition-all",
        ctx.kit === "hud"
          ? cn(
              "border-b-2 border-transparent",
              active ? "border-[#7df4ff] text-[#7df4ff]" : "text-[#aab3d1] hover:text-white"
            )
          : cn(
              "rounded-md",
              active
                ? ctx.kit === "untitled"
                  ? "bg-[#7f56d9] text-white shadow-xs"
                  : "bg-white/15 text-white"
                : "text-[#aab3d1] hover:text-white"
            ),
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(TabsContext);
  if (!ctx || ctx.value !== value) return null;

  return (
    <div role="tabpanel" className={cn("animate-[hudIn_0.25s_ease-out]", className)}>
      {children}
    </div>
  );
}
