import { Button } from '../design-system'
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
    <Button
      variant="secondary"
      size="sm"
      pressed={isFavorite}
      onClick={handleClick}
      title={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
    >
      {isFavorite ? '★' : '☆'}
      {withLabel && (isFavorite ? ' В обраному' : ' Додати в обране')}
    </Button>
  )
}
