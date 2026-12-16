import { Link } from 'react-router'
import { Button, Stack } from '../design-system'
import { ROUTES } from '../constants/routes.js'

export default function NotFoundPage() {
  return (
    <Stack gap="md">
      <h1>Сторінку не знайдено</h1>
      <Stack direction="row">
        <Button as={Link} to={ROUTES.home} variant="ghost">← На головну</Button>
      </Stack>
    </Stack>
  )
}
