import { useState } from 'react'
import Input from './Input.jsx'
import Stack from '../Stack/Stack.jsx'

export default {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'Введіть текст', size: 'md' },
}

export const Playground = {
  render: (args) => {
    const [value, setValue] = useState('')
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  },
}

export const Sizes = {
  render: () => (
    <Stack gap="md">
      <Input size="sm" placeholder="Small" readOnly />
      <Input size="md" placeholder="Medium" readOnly />
      <Input size="lg" placeholder="Large" readOnly />
    </Stack>
  ),
}

export const Invalid = { args: { invalid: true, defaultValue: 'Невірне значення' } }
export const Disabled = { args: { disabled: true, defaultValue: 'Недоступне' } }
