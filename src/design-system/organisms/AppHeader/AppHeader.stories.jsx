import AppHeader from './AppHeader.jsx'
import Button from '../../atoms/Button/Button.jsx'
import Badge from '../../atoms/Badge/Badge.jsx'

export default {
  title: 'Organisms/AppHeader',
  component: AppHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    brand: <a href="#">Мій застосунок</a>,
    nav: <a href="#" aria-current="page">Дашборд</a>,
    actions: [
      <Badge key="b" tone="warning">★ Обране: 3</Badge>,
      <Button key="t" variant="secondary" size="sm">Тема: світла</Button>,
    ],
  },
}

export const Default = {}
