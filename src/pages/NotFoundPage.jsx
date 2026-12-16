import { Link } from 'react-router'
import { ROUTES } from '../constants/routes.js'

export default function NotFoundPage() {
  return (
    <>
      <h1>Сторінку не знайдено</h1>
      <Link to={ROUTES.home}>← На головну</Link>
    </>
  )
}
