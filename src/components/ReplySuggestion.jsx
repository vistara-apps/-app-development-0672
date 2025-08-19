import { useState } from 'react'
import { Copy, Check, Loader2 } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'

export default function ReplySuggestion({ reply, onSelect, isLoading = false }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reply)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  if (isLoading) {
    return (
      <Card className="p-4 bg-card border-border">
        <div className="flex items-center gap-3">
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <div className="flex-1">
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded animate-pulse"></div>
              <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-4 bg-card border-border hover:border-accent/50 transition-colors">
      <div className="space-y-4">
        <p className="text-foreground leading-relaxed">{reply}</p>
        
        <div className="flex items-center gap-2 justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="flex items-center gap-2"
          >
            {copied ? (
              <Check className="w-4 h-4 text-accent" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            {copied ? 'Copied!' : 'Copy'}
          </Button>
          
          <Button
            size="sm"
            onClick={() => onSelect(reply)}
            className="flex items-center gap-2"
          >
            Use This Reply
          </Button>
        </div>
      </div>
    </Card>
  )
}