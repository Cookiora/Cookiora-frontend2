"use client";

import { MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { INSTAGRAM_HANDLE } from "@/lib/site";

/** Placeholder until the café's WhatsApp number is connected. */
export function WhatsAppButton() {
  return (
    <button
      type="button"
      onClick={() =>
        toast(`WhatsApp chat is coming soon. For now, find us on Instagram ${INSTAGRAM_HANDLE}.`)
      }
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 cursor-pointer items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span>WhatsApp us</span>
    </button>
  );
}
