import StatCard from './StatCard.jsx'

export default {
  title: 'Molecules/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  args: { title: 'Показник', value: '142', caption: 'пояснення' },
}

export const Default = {}
export const WithoutCaption = { args: { caption: undefined } }
