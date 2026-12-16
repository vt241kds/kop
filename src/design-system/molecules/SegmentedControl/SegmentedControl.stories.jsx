import { useState } from 'react'
import SegmentedControl from './SegmentedControl.jsx'

const OPTIONS = [
  { value: 'bar', label: 'Стовпчики' },
  { value: 'line', label: 'Лінія' },
  { value: 'area', label: 'Область' },
]

export default {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: { options: OPTIONS, ariaLabel: 'Тип графіка' },
}

export const Interactive = {
  render: (args) => {
    const [value, setValue] = useState('bar')
    return <SegmentedControl {...args} value={value} onChange={setValue} />
  },
}
