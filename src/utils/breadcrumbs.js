const LABELS = {
  news: 'Noticias',
  'buy-me-a-coffee': 'Donar',
  projects: 'Proyectos',
  'score-mobile': 'Score Mobile',
}

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

// Path from the home page to `pathname`: one { name, url } per level.
export function breadcrumbsOf(pathname, siteUrl) {
  const parts = pathname.split('/').filter(Boolean)
  const levels = parts.map((part, i) => {
    const path = `/${parts.slice(0, i + 1).join('/')}`
    return {
      name: capitalize(LABELS[part] || part),
      // No hay página /projects/: los proyectos están en la portada.
      url: path === '/projects' ? `${siteUrl}/#projects` : `${siteUrl}${path}/`,
    }
  })
  return [{ name: 'Inicio', url: siteUrl }, ...levels]
}
