import { Controller } from 'react-hook-form'

export default function TextField({ control, name, label, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input
            type="text"
            placeholder={placeholder}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
    </label>
  )
}
