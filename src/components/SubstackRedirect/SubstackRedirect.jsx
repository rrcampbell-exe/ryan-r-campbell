import { PUBLICATION } from '../../constants/site'
import { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const SubstackRedirect = () => {
  const { slug, tag } = useParams();

  useEffect(() => {
    if (slug && slug !== 'all-blog-posts-now-on-substack') {
      window.location.replace(`${PUBLICATION}p/${slug}`)
    } else if (tag) {
      window.location.replace(`${PUBLICATION}t/${tag}`)
    } else {
      window.location.replace(PUBLICATION)
    }
  }, [slug, tag])

  return null
}

export default SubstackRedirect
