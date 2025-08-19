import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'

export default function MessageInput({ value, onChange, onGenerate, isGenerating }) {
  return (
    <div className="space-y-4">
      <Textarea
        placeholder="Paste the message you want to reply to..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[120px] resize-none bg-card border-border"
        disabled={isGenerating}
      />
      
      <div className="flex justify-end">
        <Button
          onClick={onGenerate}
          disabled={!value.trim() || isGenerating}
          className="flex items-center gap-2"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {isGenerating ? 'Generating...' : 'Generate Replies'}
        </Button>
      </div>
    </div>
  )
}