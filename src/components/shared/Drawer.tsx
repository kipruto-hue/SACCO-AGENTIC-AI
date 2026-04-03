"use client";

import React, { useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  width?: string;
  className?: string;
}

export function Drawer({ open, onClose, title, children, width = "480px", className }: DrawerProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.div
            className={cn(
              "fixed inset-y-0 right-0 z-50 flex flex-col border-[0.5px] border-[rgba(0,0,0,0.10)] bg-white",
              "md:inset-y-0 md:right-0",
              className
            )}
            style={{ width: "100%", maxWidth: width }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Title bar */}
            {title && (
              <div className="flex items-center justify-between border-b-[0.5px] border-[rgba(0,0,0,0.10)] px-6 py-4">
                <h2 className="text-[18px] font-medium text-[var(--color-sacco-text)]">
                  {title}
                </h2>
                <button
                  onClick={onClose}
                  className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-[var(--color-sacco-bg)]"
                  aria-label="Close"
                >
                  <X className="size-4 text-[var(--color-sacco-text-secondary)]" />
                </button>
              </div>
            )}

            {/* Close button when no title */}
            {!title && (
              <div className="flex justify-end px-6 pt-4">
                <button
                  onClick={onClose}
                  className="flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-[var(--color-sacco-bg)]"
                  aria-label="Close"
                >
                  <X className="size-4 text-[var(--color-sacco-text-secondary)]" />
                </button>
              </div>
            )}

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto sacco-scroll px-6 py-4">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
