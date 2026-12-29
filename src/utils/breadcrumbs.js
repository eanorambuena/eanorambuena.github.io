const LABELS = {
  news: { es: 'Noticias', en: 'News' },
  'buy-me-a-coffee': { es: 'Donar', en: 'Donate' },
  projects: { es: 'Proyectos', en: 'Projects' },
  geoda: { es: 'GEODA', en: 'GEODA' },
  neuralworks: { es: 'NeuralWorks', en: 'NeuralWorks' },
  'score-mobile': { es: 'Score Mobile', en: 'Score Mobile' },
}

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

// Path from the home page to `pathname`: one { name, nameEn, url } per level.
export function breadcrumbsOf(pathname, siteUrl) {
  const parts = pathname.split('/').filter(Boolean)
  const levels = parts.map((part, i) => {
    const path = `/${parts.slice(0, i + 1).join('/')}`
    const plain = capitalize(part)
    const label = LABELS[part] || { es: plain, en: plain }
    return {
      name: label.es,
      nameEn: label.en,
      // No hay página /projects/: los proyectos están en la portada.
      url: path === '/projects' ? `${siteUrl}/#projects` : `${siteUrl}${path}/`,
    }
  })
  return [{ name: 'Inicio', nameEn: 'Home', url: siteUrl }, ...levels]
}
