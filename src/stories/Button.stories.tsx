import preview from "../../.storybook/preview"
import { Button } from "@/components/ui/button"

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "送信する" },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
    },
    size: { control: "select", options: ["xs", "sm", "default", "lg"] },
  },
})

export const Default = meta.story()
export const Outline = meta.story({ args: { variant: "outline" } })
export const Secondary = meta.story({ args: { variant: "secondary" } })
export const Ghost = meta.story({ args: { variant: "ghost" } })
export const Destructive = meta.story({ args: { variant: "destructive" } })
export const Disabled = meta.story({ args: { disabled: true } })
