import StatusMessage from './StatusMessage.jsx'

export default {
  title: 'Molecules/StatusMessage',
  component: StatusMessage,
  tags: ['autodocs'],
  argTypes: { type: { control: 'select', options: ['loading', 'error', 'empty'] } },
}

export const Loading = { args: { type: 'loading', children: 'Завантаження...' } }
export const Error = { args: { type: 'error', children: 'Не вдалося завантажити дані' } }
export const Empty = { args: { type: 'empty', children: 'Нічого не знайдено' } }
