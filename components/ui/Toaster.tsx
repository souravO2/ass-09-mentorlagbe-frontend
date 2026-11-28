"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import { useTheme } from "next-themes"

export function Toaster(props: ToasterProps) {
  const { resolvedTheme } = useTheme()

  return (
    <Sonner
      position="bottom-right"
      closeButton
      theme={resolvedTheme as ToasterProps["theme"]}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-2xl !border-2 !border-ink !bg-surface !text-ink !shadow-hard-sm !font-sans !p-4 !gap-3",
          title: "!font-bold",
          description: "!font-medium !opacity-80",
          success: "!bg-mint !text-accent-fg",
          error: "!bg-coral !text-accent-fg",
          warning: "!bg-lemon !text-accent-fg",
          info: "!bg-sky !text-accent-fg",
          actionButton:
            "!rounded-full !border-2 !border-ink !bg-lemon !font-bold !text-accent-fg",
          cancelButton:
            "!rounded-full !border-2 !border-ink !bg-surface !font-bold !text-ink",
          closeButton: "!border-2 !border-ink !bg-surface !text-ink",
        },
      }}
      {...props}
    />
  )
}
