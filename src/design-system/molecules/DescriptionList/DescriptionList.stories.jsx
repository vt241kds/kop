import DescriptionList from './DescriptionList.jsx'
import Badge from '../../atoms/Badge/Badge.jsx'

export default {
  title: 'Molecules/DescriptionList',
  component: DescriptionList,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Назва', value: 'Значення' },
      { label: 'Число', value: '42' },
      { label: 'Статус', value: <Badge tone="success">Активний</Badge> },
    ],
  },
}

export const Default = {}
