import { useState } from 'react'
import Select from './Select.jsx'

const OPTIONS = [
  { value: 'a', label: 'Варіант A' },
  { value: 'b', label: 'Варіант B' },
  { value: 'c', label: 'Варіант C' },
]

export default {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { options: OPTIONS, size: 'md' },
}

export const Playground = {
  render: (args) => {
    const [value, setValue] = useState('a')
    return <Select {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  },
}

export const Invalid = { args: { invalid: true } }
export const Disabled = { args: { disabled: true } }
