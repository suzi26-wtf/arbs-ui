import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, "id"> | string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const toast = React.useCallback((input: Omit<ToastItem, "id"> | string) => {
    const id = Math.random().toString(36).slice(2, 9);
    const item: ToastItem = typeof input === "string" ? { id, title: input } : { id, ...input };
    setItems((prev) => [...prev, item]);
    setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="fixed right-4 bottom-4 z-50 flex w-full max-w-xs flex-col gap-2"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "arbs-glass flex items-start justify-between gap-2 rounded-xl px-4 py-3 text-sm text-[#f2f5ff] shadow-xl",
              item.variant === "danger" && "border-[#ff4d6d]/50",
              item.variant === "success" && "border-[#5dffa0]/50",
              item.variant === "warning" && "border-[#ffc14d]/50"
            )}
          >
            <div>
              <p className="font-semibold">{item.title}</p>
              {item.description && <p className="text-xs text-[#aab3d1]">{item.description}</p>}
            </div>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
              className="cursor-pointer text-[#aab3d1] hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
