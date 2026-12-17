import preview from "../../.storybook/preview"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const options = [
  { value: "email", label: "メール" },
  { value: "phone", label: "電話" },
  { value: "none", label: "連絡不要" },
]

const meta = preview.meta({
  title: "UI/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { defaultValue: "email", "aria-label": "連絡方法" },
  render: (args) => (
    <RadioGroup {...args}>
      {options.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={value} />
          <Label htmlFor={value}>{label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
})

export const Default = meta.story()
export const Disabled = meta.story({ args: { disabled: true } })
