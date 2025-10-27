"use client"

import { Button } from "@/components/ui/button"
import { Share2, Check, Copy } from "lucide-react"
import { useState } from "react"

export function ShareButton() {
  const [status, setStatus] = useState<"idle" | "shared" | "copied">("idle")

  const handleShare = async () => {
    const shareData = {
      title: "Portfolio | Your Name",
      text: "Check out my professional portfolio!",
      url: window.location.href,
    }

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
        setStatus("shared")
        setTimeout(() => setStatus("idle"), 2000)
      } else {
        await copyToClipboard()
      }
    } catch (error) {
      if (error instanceof Error) {
        // User cancelled the share or permission denied - fallback to clipboard
        if (error.name === "AbortError" || error.name === "NotAllowedError") {
          await copyToClipboard()
        } else {
          console.error("[v0] Error sharing:", error)
          await copyToClipboard()
        }
      }
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus("copied")
      setTimeout(() => setStatus("idle"), 2000)
    } catch (clipboardError) {
      console.error("Clipboard access denied")
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={handleShare} className="gap-2 bg-transparent">
      {status === "shared" && <Check className="h-4 w-4" />}
      {status === "copied" && <Copy className="h-4 w-4" />}
      {status === "idle" && <Share2 className="h-4 w-4" />}
      {status === "shared" ? "Shared!" : status === "copied" ? "Copied!" : "Share"}
    </Button>
  )
}
