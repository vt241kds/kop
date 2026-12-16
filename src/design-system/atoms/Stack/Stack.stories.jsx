import Stack from './Stack.jsx'
import Button from '../Button/Button.jsx'

export default {
  title: 'Atoms/Stack',
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'select', options: ['column', 'row'] },
    gap: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    align: { control: 'select', options: [undefined, 'start', 'center', 'end'] },
    justify: { control: 'select', options: [undefined, 'between'] },
    wrap: { control: 'boolean' },
  },
  args: {
    direction: 'row',
    gap: 'md',
    children: [
      <Button key="1">Один</Button>,
      <Button key="2" variant="secondary">Два</Button>,
      <Button key="3" variant="ghost">Три</Button>,
    ],
  },
}

export const Row = {}
export const Column = { args: { direction: 'column', align: 'start' } }
