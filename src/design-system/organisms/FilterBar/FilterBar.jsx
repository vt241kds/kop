import Stack from '../../atoms/Stack/Stack.jsx'
import Input from '../../atoms/Input/Input.jsx'
import Select from '../../atoms/Select/Select.jsx'
import Button from '../../atoms/Button/Button.jsx'
import FormField from '../../molecules/FormField/FormField.jsx'

/**
 * Універсальна панель фільтрів. Поля описуються конфігом:
 * { name, label, type: 'text' | 'select', options?, placeholder? }.
 * Значення (values) і зміни (onChange) керуються ззовні, тобто поля контрольовані.
 */
export default function FilterBar({ fields, values, onChange, onReset, resetLabel = 'Скинути' }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Stack direction="row" gap="md" align="end" wrap>
        {fields.map((field) => (
          <FormField key={field.name} label={field.label}>
            {field.type === 'select' ? (
              <Select
                options={field.options}
                value={values[field.name]}
                onChange={(event) => onChange(field.name, event.target.value)}
              />
            ) : (
              <Input
                placeholder={field.placeholder}
                value={values[field.name]}
                onChange={(event) => onChange(field.name, event.target.value)}
              />
            )}
          </FormField>
        ))}
        <Button variant="secondary" onClick={onReset}>{resetLabel}</Button>
      </Stack>
    </form>
  )
}
