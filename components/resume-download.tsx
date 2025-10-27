"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export function ResumeDownload() {
  const handleDownload = () => {
    // In production, link to your actual resume PDF
    const link = document.createElement("a")
    link.href = "/resume.pdf" // Place your resume.pdf in the public folder
    link.download = "Your_Name_Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Button variant="outline" size="lg" onClick={handleDownload} className="gap-2 bg-transparent">
      <Download className="h-4 w-4" />
      Download Resume
    </Button>
  )
}
