import FormField from './FormField.jsx'
import Input from '../../atoms/Input/Input.jsx'
import Select from '../../atoms/Select/Select.jsx'

export default {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: { label: 'Підпис поля' },
}

export const WithInput = { args: { children: <Input placeholder="Текст" /> } }

export const WithSelect = {
  args: { children: <Select options={[{ value: '1', label: 'Один' }, { value: '2', label: 'Два' }]} /> },
}

export const WithError = {
  args: { error: 'Обов’язкове поле', children: <Input invalid placeholder="Текст" /> },
}
