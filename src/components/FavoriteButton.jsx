import { useDashboardStore } from '../store/dashboardStore.js'
import { selectIsFavorite, selectToggleFavorite } from '../store/selectors.js'

export default function FavoriteButton({ id, withLabel = false }) {
  const isFavorite = useDashboardStore(selectIsFavorite(id))
  const toggleFavorite = useDashboardStore(selectToggleFavorite)

  function handleClick(event) {
    event.stopPropagation() 
    toggleFavorite(id)
  }

  return (
    <button
      className={`favorite-btn${isFavorite ? ' favorite-btn--active' : ''}`}
      onClick={handleClick}
      aria-pressed={isFavorite}
      title={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
    >
      {isFavorite ? '★' : '☆'}
      {withLabel && (isFavorite ? ' В обраному' : ' Додати в обране')}
    </button>
  )
}
