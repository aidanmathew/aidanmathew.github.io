// Page titles and descriptions. Read by the app (usePageMeta) and by
// scripts/create-pages-routes.js, which writes them into each route's HTML.
// Keep this file to plain data: the build script evaluates it outside React.

export const SITE_URL = 'https://aidanmathew.github.io'

export const SITE_TITLE =
  'Aidan Mathew — Data Engineer | Azure, Databricks, Python, SQL'

export const SITE_DESCRIPTION =
  'Portfolio of Aidan Mathew, a Data Engineer building data pipelines and warehouse models with Azure, Databricks, Python, and SQL.'

export const PAGES = {
  '/projects': {
    title: 'Projects — Aidan Mathew',
    description:
      'Data engineering, software, embedded, and machine-learning projects by Aidan Mathew, including a Databricks lakehouse over 2.9 million chess games.',
  },
  '/experience': {
    title: 'Experience — Aidan Mathew',
    description:
      'Work, teaching, and education of Aidan Mathew: data engineering at Manulife, co-ops across four industries, and McMaster University.',
  },
  '/resume': {
    title: 'Resume — Aidan Mathew',
    description:
      'Resume of Aidan Mathew, Associate Data Engineer working with Azure, Databricks, Python, and SQL.',
  },
}

export function projectMeta(project) {
  return {
    title: `${project.name} — Aidan Mathew`,
    description: project.summary,
  }
}
