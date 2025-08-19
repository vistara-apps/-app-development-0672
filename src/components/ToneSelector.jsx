import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"

const tones = [
  { value: 'professional', label: 'Professional' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'casual', label: 'Casual' },
  { value: 'formal', label: 'Formal' },
  { value: 'enthusiastic', label: 'Enthusiastic' },
  { value: 'concise', label: 'Concise' },
  { value: 'witty', label: 'Witty' },
  { value: 'empathetic', label: 'Empathetic' }
]

export default function ToneSelector({ value, onChange }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-48 bg-card border-border">
        <SelectValue placeholder="Select tone" />
      </SelectTrigger>
      <SelectContent className="bg-card border-border">
        {tones.map((tone) => (
          <SelectItem
            key={tone.value}
            value={tone.value}
            className="hover:bg-accent/10"
          >
            {tone.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}