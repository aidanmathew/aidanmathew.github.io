import { useEffect } from 'react'
import { SITE_TITLE, SITE_DESCRIPTION } from '../dataHelpers/PageMeta'

// Sets the tab title and meta description while a page is shown, so moving
// between pages inside the app keeps them in step with the URL.
export default function usePageMeta(meta) {
  const title = meta ? meta.title : SITE_TITLE
  const description = meta ? meta.description : SITE_DESCRIPTION

  useEffect(() => {
    document.title = title
    const tag = document.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', description)
  }, [title, description])
}
