import Spinner from './Spinner.jsx'
import Stack from '../Stack/Stack.jsx'

export default {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
  args: { size: 'md' },
}

export const Playground = {}

export const Sizes = {
  render: () => (
    <Stack direction="row" gap="md" align="center">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </Stack>
  ),
}
