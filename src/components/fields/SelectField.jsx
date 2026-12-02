import { Controller } from 'react-hook-form'

export default function SelectField({ control, name, label, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <select value={field.value} onChange={field.onChange}>
            {options.map(({ value, label: optionLabel }) => (
              <option key={value} value={value}>
                {optionLabel}
              </option>
            ))}
          </select>
        )}
      />
    </label>
  )
}
