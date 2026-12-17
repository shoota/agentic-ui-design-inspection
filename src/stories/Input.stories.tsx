import preview from "../../.storybook/preview"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = preview.meta({
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: { id: "email", type: "email", placeholder: "name@example.com" },
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor={args.id}>メールアドレス</Label>
      <Input {...args} />
    </div>
  ),
})

export const Default = meta.story()
export const Filled = meta.story({ args: { defaultValue: "name@example.com" } })
export const Invalid = meta.story({
  args: { defaultValue: "name@", "aria-invalid": true },
})
export const Disabled = meta.story({ args: { disabled: true } })
