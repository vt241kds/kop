import TextField from './fields/TextField.jsx'
import SelectField from './fields/SelectField.jsx'
import { useFilters } from '../context/FiltersContext.jsx'
import { MAGNITUDE_OPTIONS, PERIOD_OPTIONS, LIMIT_OPTIONS } from '../constants/filters.js'

export default function FiltersForm() {
  const { control, resetFilters } = useFilters()

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <TextField control={control} name="search" label="Пошук за місцем" placeholder="напр. Japan" />
      <SelectField control={control} name="minMagnitude" label="Мін. магнітуда" options={MAGNITUDE_OPTIONS} />
      <SelectField control={control} name="period" label="Період" options={PERIOD_OPTIONS} />
      <SelectField control={control} name="limit" label="Ліміт записів" options={LIMIT_OPTIONS} />
      <button type="button" onClick={resetFilters}>Скинути фільтри</button>
    </form>
  )
}
