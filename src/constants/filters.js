export const DEFAULT_FILTERS = {
  search: '',
  minMagnitude: '0',
  period: '1',
  limit: '100',
}

export const MAGNITUDE_OPTIONS = [
  { value: '0', label: 'Будь-яка' },
  { value: '2.5', label: '2.5+' },
  { value: '4.5', label: '4.5+' },
  { value: '6', label: '6+' },
]

export const PERIOD_OPTIONS = [
  { value: '1', label: 'Остання доба' },
  { value: '7', label: 'Останній тиждень' },
  { value: '30', label: 'Останній місяць' },
]

export const LIMIT_OPTIONS = [
  { value: '50', label: '50' },
  { value: '100', label: '100' },
  { value: '200', label: '200' },
]

export const DEBOUNCE_DELAY_MS = 400

export const FILTER_FIELDS = [
  { name: 'search', label: 'Пошук за місцем', type: 'text', placeholder: 'напр. Japan' },
  { name: 'minMagnitude', label: 'Мін. магнітуда', type: 'select', options: MAGNITUDE_OPTIONS },
  { name: 'period', label: 'Період', type: 'select', options: PERIOD_OPTIONS },
  { name: 'limit', label: 'Ліміт записів', type: 'select', options: LIMIT_OPTIONS },
]
