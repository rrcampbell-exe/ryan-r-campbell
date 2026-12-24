import { DomUtils, parseDocument } from 'htmlparser2'

const FEED_URL = 'https://www.r-on-everything.com/feed'
const elements = (node, name) => DomUtils.getElementsByTagName(name, node)
const field = (item, name) => {
  const node = item.children.find(child => child.name === name)
  return node ? DomUtils.textContent(node).trim() : ''
}
const plainText = node => DomUtils.textContent(node).replace(/\s+/g, ' ').trim()

const httpsUrl = value => {
  if (!value || !URL.canParse(value)) return null
  const url = new URL(value)
  return url.protocol === 'https:' && !url.username && !url.password ? url : null
}

// Substack exposes the share image as an RSS enclosure. Older posts can
// instead have a media tag or only an inline lead illustration.
const findArtwork = (item, body) => {
  const candidates = [
    ...elements(item, 'enclosure').filter(tag => tag.attribs.type?.startsWith('image/')),
    ...elements(item, 'media:content').filter(tag =>
      tag.attribs.medium === 'image' || tag.attribs.type?.startsWith('image/')
    ),
    ...elements(item, 'media:thumbnail'),
    ...elements(body, 'img').filter(({ attribs }) => attribs.width !== '1' && attribs.height !== '1')
  ]
  for (const { attribs } of candidates) {
    const image = httpsUrl(attribs.url || attribs.src)
    if (image) return image.href
  }
  return null
}

// Written announcements can have image enclosures too. A single reference
// to an episode in a full essay is not a reason to exclude that essay.
const isPodcastPost = (item, title, excerpt, body) => {
  if (elements(item, 'enclosure').some(tag => tag.attribs.type?.startsWith('audio/'))) return true
  if (field(item, 'itunes:episode') || elements(item, 'itunes:duration').length) return true
  if (elements(item, 'category').some(tag => /^podcast(?:s| digest| episode)?$/i.test(plainText(tag)))) return true
  if (/\b(?:podcast|episode) (?:digest|roundup|recap)\b/i.test(title + ' ' + excerpt)) return true
  if (/^(?:a |the |our )?(?:new|latest) (?:podcast )?episode\b/i.test(excerpt)) return true

  const episodes = new Set()
  for (const anchor of elements(body, 'a')) {
    const url = httpsUrl(anchor.attribs.href)
    if (url?.hostname !== 'pnc.st') continue
    const match = url.pathname.match(/^\/s\/r-on-everything\/([^/]+)/)
    if (!match) continue
    if (/^listen on your preferred podcast/i.test(plainText(anchor))) return true
    episodes.add(match[1])
  }
  return episodes.size > 1
}

export const parseFeed = (xml, limit = 2) => {
  const rss = parseDocument(xml, { xmlMode: true })
  const posts = []
  for (const item of elements(rss, 'item')) {
    if (posts.length >= limit) break
    const link = httpsUrl(field(item, 'link'))
    const date = Date.parse(field(item, 'pubDate'))
    const title = plainText(parseDocument(field(item, 'title')))
    if (!title || !link || !Number.isFinite(date)) continue

    const description = parseDocument(field(item, 'description'))
    const excerpt = plainText(description)
    const html = field(item, 'content:encoded')
    const body = html ? parseDocument(html) : description
    if (isPodcastPost(item, title, excerpt, body)) continue

    posts.push({
      id: field(item, 'guid') || link.href,
      date: new Date(date).toISOString(),
      slug: link.pathname.split('/').filter(Boolean).pop(),
      link: link.href,
      redirectToSubstack: true,
      title: { rendered: title },
      excerpt: { rendered: excerpt },
      image: findArtwork(item, body),
      tags: []
    })
  }
  return posts
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  try {
    const response = await fetch(FEED_URL)
    if (!response.ok) throw new Error(`Feed responded ${response.status}`)
    const posts = parseFeed(await response.text())
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    res.end(JSON.stringify(posts))
  } catch (error) {
    res.statusCode = 502
    res.end(JSON.stringify({ error: 'Unable to load feed' }))
  }
}
