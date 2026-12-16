import Button from './Button.jsx'
import Stack from '../Stack/Stack.jsx'

export default {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    pressed: { control: 'boolean' },
  },
  args: { children: 'Кнопка', variant: 'primary', size: 'md' },
}

export const Playground = {}

export const Variants = {
  render: () => (
    <Stack direction="row" gap="md">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </Stack>
  ),
}

export const Sizes = {
  render: () => (
    <Stack direction="row" gap="md" align="center">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </Stack>
  ),
}

export const Disabled = { args: { disabled: true } }

export const Pressed = {
  args: { variant: 'secondary', pressed: true, children: 'Натиснуто' },
}

export const AsLink = {
  args: { as: 'a', href: '#', variant: 'ghost', children: 'Кнопка-посилання' },
}
