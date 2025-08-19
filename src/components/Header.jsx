import { Settings, Zap } from 'lucide-react'
import { Button } from './ui/button'

export default function Header({ onSettingsClick }) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-lg">
              <Zap className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">ReplyFlow AI</h1>
              <p className="text-sm text-muted-foreground">
                Generate smart, context-aware replies in seconds
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-sm text-accent font-medium">Free Tier</span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onSettingsClick}
              className="flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}