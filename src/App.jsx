import { useState, useEffect } from 'react'
import Header from './components/Header'
import MessageInput from './components/MessageInput'
import ReplySuggestion from './components/ReplySuggestion'
import ToneSelector from './components/ToneSelector'
import ProfileSettings from './components/ProfileSettings'
import { generateReplies } from './services/ai'

function App() {
  const [currentMessage, setCurrentMessage] = useState('')
  const [replySuggestions, setReplySuggestions] = useState([])
  const [selectedTone, setSelectedTone] = useState('professional')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [userProfile, setUserProfile] = useState({
    preferredTone: 'professional',
    customStyleInstructions: ''
  })
  const [conversationHistory, setConversationHistory] = useState([])

  const handleGenerateReplies = async () => {
    if (!currentMessage.trim()) return

    setIsGenerating(true)
    try {
      const replies = await generateReplies(
        currentMessage,
        selectedTone,
        userProfile.customStyleInstructions,
        conversationHistory
      )
      setReplySuggestions(replies)
      
      // Add message to conversation history
      const newHistoryEntry = {
        sender: 'incoming',
        content: currentMessage,
        timestamp: new Date().toISOString()
      }
      setConversationHistory(prev => [...prev, newHistoryEntry])
    } catch (error) {
      console.error('Error generating replies:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSelectReply = (reply) => {
    // Add selected reply to conversation history
    const replyEntry = {
      sender: 'user',
      content: reply,
      timestamp: new Date().toISOString()
    }
    setConversationHistory(prev => [...prev, replyEntry])
    
    // Clear current message and suggestions
    setCurrentMessage('')
    setReplySuggestions([])
  }

  const handleProfileUpdate = (newProfile) => {
    setUserProfile(newProfile)
    setSelectedTone(newProfile.preferredTone)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onSettingsClick={() => setShowSettings(true)} />
      
      <main className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="space-y-8">
          {/* Tone Selector */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-muted-foreground">
              Reply Tone:
            </label>
            <ToneSelector
              value={selectedTone}
              onChange={setSelectedTone}
            />
          </div>

          {/* Message Input */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Incoming Message</h2>
            <MessageInput
              value={currentMessage}
              onChange={setCurrentMessage}
              onGenerate={handleGenerateReplies}
              isGenerating={isGenerating}
            />
          </div>

          {/* Reply Suggestions */}
          {(replySuggestions.length > 0 || isGenerating) && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Reply Suggestions</h3>
              <div className="space-y-3">
                {isGenerating ? (
                  <ReplySuggestion
                    reply=""
                    isLoading={true}
                    onSelect={() => {}}
                  />
                ) : (
                  replySuggestions.map((reply, index) => (
                    <ReplySuggestion
                      key={index}
                      reply={reply}
                      onSelect={() => handleSelectReply(reply)}
                    />
                  ))
                )}
              </div>
            </div>
          )}

          {/* Conversation History */}
          {conversationHistory.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Recent Conversation</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {conversationHistory.slice(-6).map((message, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg text-sm ${
                      message.sender === 'incoming'
                        ? 'bg-muted text-muted-foreground'
                        : 'bg-primary/10 text-primary-foreground ml-8'
                    }`}
                  >
                    <div className="font-medium text-xs mb-1">
                      {message.sender === 'incoming' ? 'Incoming' : 'Your Reply'}
                    </div>
                    {message.content}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Profile Settings Modal */}
      {showSettings && (
        <ProfileSettings
          profile={userProfile}
          onUpdate={handleProfileUpdate}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  )
}

export default App