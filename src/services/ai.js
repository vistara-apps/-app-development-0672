import OpenAI from 'openai'

// Initialize OpenAI client with OpenRouter
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateReplies(message, tone, customInstructions, conversationHistory) {
  try {
    // Build context from conversation history
    const contextMessages = conversationHistory
      .slice(-4) // Last 4 messages for context
      .map(msg => `${msg.sender === 'incoming' ? 'Them' : 'You'}: ${msg.content}`)
      .join('\n')

    const contextPrompt = contextMessages 
      ? `Previous conversation context:\n${contextMessages}\n\n`
      : ''

    const systemPrompt = `You are an AI assistant that generates smart, contextual reply suggestions. 

Generate 3 different reply options to the following message with a ${tone} tone.

${customInstructions ? `Additional style instructions: ${customInstructions}` : ''}

Guidelines:
- Each reply should be distinct and offer different approaches
- Keep replies natural and conversational
- Consider the context of any previous conversation
- Maintain the requested tone throughout
- Make replies actionable when appropriate
- Keep replies concise but complete (1-3 sentences typically)

Return only the 3 replies, one per line, without numbering or bullet points.`

    const userPrompt = `${contextPrompt}New message to reply to: "${message}"`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    const content = response.choices[0]?.message?.content || ''
    
    // Split the response into individual replies and clean them up
    const replies = content
      .split('\n')
      .filter(line => line.trim())
      .map(line => line.replace(/^\d+\.\s*/, '').replace(/^[•\-]\s*/, '').trim())
      .filter(line => line.length > 0)
      .slice(0, 3) // Ensure we only get 3 replies

    return replies.length > 0 ? replies : ['Sorry, I couldn\'t generate a reply at the moment. Please try again.']
  } catch (error) {
    console.error('Error generating replies:', error)
    return ['Sorry, I couldn\'t generate a reply at the moment. Please try again.']
  }
}