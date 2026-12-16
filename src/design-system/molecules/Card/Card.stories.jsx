import Card from './Card.jsx'
import Button from '../../atoms/Button/Button.jsx'

export default {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  args: { title: 'Заголовок картки', children: 'Довільний вміст усередині картки.' },
}

export const Default = {}
export const WithActions = { args: { actions: <Button size="sm" variant="secondary">Дія</Button> } }
export const WithoutTitle = { args: { title: undefined } }
