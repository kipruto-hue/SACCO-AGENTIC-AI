"use client";

import React, { useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  variant?: "danger" | "primary";
  className?: string;
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  variant = "primary",
  className,
}: ConfirmModalProps) {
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

  const confirmColor =
    variant === "danger"
      ? "bg-[var(--color-sacco-red)] text-white hover:bg-[var(--color-sacco-red)]/90"
      : "bg-[var(--color-sacco-blue)] text-white hover:bg-[var(--color-sacco-blue)]/90";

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
            transition={{ duration: 0.15 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className={cn(
              "fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-xl border-[0.5px] border-[rgba(0,0,0,0.10)] bg-white p-6",
              className
            )}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            {/* Title */}
            <h3 className="text-[18px] font-medium text-[var(--color-sacco-text)]">
              {title}
            </h3>

            {/* Message */}
            <p className="mt-2 text-[14px] leading-[20px] text-[var(--color-sacco-text-secondary)]">
              {message}
            </p>

            {/* Actions */}
            <div className="mt-6 flex items-center justify-end gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="border-[rgba(0,0,0,0.10)] bg-white text-[var(--color-sacco-text)] hover:bg-[var(--color-sacco-bg)]"
              >
                Cancel
              </Button>
              <Button
                onClick={onConfirm}
                className={cn(
                  "border-0 shadow-none",
                  confirmColor
                )}
              >
                Confirm
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
