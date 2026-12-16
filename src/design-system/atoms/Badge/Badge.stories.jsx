import Badge from './Badge.jsx'
import Stack from '../Stack/Stack.jsx'

export default {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: { tone: { control: 'select', options: ['neutral', 'info', 'success', 'warning', 'danger'] } },
  args: { children: 'Badge', tone: 'neutral' },
}

export const Playground = {}

export const Tones = {
  render: () => (
    <Stack direction="row" gap="md">
      <Badge tone="neutral">Neutral</Badge>
      <Badge tone="info">Info</Badge>
      <Badge tone="success">Success</Badge>
      <Badge tone="warning">Warning</Badge>
      <Badge tone="danger">Danger</Badge>
    </Stack>
  ),
}
