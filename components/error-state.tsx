"use client"

import { CloudOff } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/50 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10 mb-6">
          <CloudOff className="w-10 h-10 text-destructive" />
        </div>
        <h2 className="text-2xl font-bold mb-3">Unable to Load Weather</h2>
        <p className="text-muted-foreground mb-6 max-w-md">{message}</p>
        <Button onClick={onRetry} size="lg" className="rounded-xl">
          Try Again
        </Button>
      </div>
    </div>
  )
}
