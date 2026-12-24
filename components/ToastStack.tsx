"use client";

import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "./StoreProvider";
import { cn } from "@/lib/utils";

export function ToastStack() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-4 right-4 sm:right-auto z-[80] flex flex-col gap-2 pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon =
            toast.tone === "error"
              ? AlertCircle
              : toast.tone === "info"
              ? Info
              : CheckCircle2;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-md shadow-xl border max-w-sm",
                toast.tone === "error"
                  ? "bg-error text-on-error border-error"
                  : "bg-deep-navy text-pure-white border-dark-outline"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0",
                  toast.tone === "error"
                    ? "text-pure-white"
                    : toast.tone === "info"
                    ? "text-tech-cyan"
                    : "text-success"
                )}
                aria-hidden="true"
              />
              <span className="font-body text-body-md leading-snug flex-1">{toast.text}</span>
              <button
                type="button"
                aria-label="Đóng thông báo"
                onClick={() => dismissToast(toast.id)}
                className="p-0.5 rounded hover:bg-white/10"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
