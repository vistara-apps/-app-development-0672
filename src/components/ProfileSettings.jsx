import { useState } from 'react'
import { X, Save } from 'lucide-react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import ToneSelector from './ToneSelector'

export default function ProfileSettings({ profile, onUpdate, onClose }) {
  const [preferredTone, setPreferredTone] = useState(profile.preferredTone)
  const [customStyleInstructions, setCustomStyleInstructions] = useState(profile.customStyleInstructions)

  const handleSave = () => {
    onUpdate({
      preferredTone,
      customStyleInstructions
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Profile Settings</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-1 h-auto"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tone">Preferred Tone</Label>
              <ToneSelector
                value={preferredTone}
                onChange={setPreferredTone}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="style">Custom Style Instructions</Label>
              <Textarea
                id="style"
                placeholder="e.g., Always use emojis, Keep responses under 50 words, Include my signature..."
                value={customStyleInstructions}
                onChange={(e) => setCustomStyleInstructions(e.target.value)}
                className="min-h-[100px] bg-background border-border"
              />
              <p className="text-xs text-muted-foreground">
                These instructions will be applied to all generated replies
              </p>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}