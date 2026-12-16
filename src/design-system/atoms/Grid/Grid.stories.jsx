import Grid from './Grid.jsx'
import Badge from '../Badge/Badge.jsx'

const cells = Array.from({ length: 6 }, (_, i) => <Badge key={i} tone="info">Клітинка {i + 1}</Badge>)

export default {
  title: 'Atoms/Grid',
  component: Grid,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'select', options: ['sm', 'md', 'lg'] },
    gap: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: { min: 'sm', gap: 'md', children: cells },
}

export const Small = {}
export const Medium = { args: { min: 'md' } }
