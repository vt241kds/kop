export const ROUTES = {
  home: '/',
  earthquakePattern: '/earthquake/:id', 
  earthquake: (id) => `/earthquake/${encodeURIComponent(id)}`, 
}
