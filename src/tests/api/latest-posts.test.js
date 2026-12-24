import { afterEach, describe, expect, test, vi } from 'vitest'
import handler, { parseFeed } from '../../../api/latest-posts.js'

const feed = `<?xml version="1.0"?>
<rss><channel>
  <item>
    <title><![CDATA[Would You Be More Kind?]]></title>
    <description><![CDATA[An essay about kindness &amp; empathy.]]></description>
    <link>https://www.r-on-everything.com/p/kindness</link>
    <guid>https://www.r-on-everything.com/p/kindness</guid>
    <pubDate>Thu, 22 Oct 2026 14:04:33 GMT</pubDate>
  </item>
  <item>
    <title>Another essay</title>
    <description>A second excerpt.</description>
    <link>https://www.r-on-everything.com/p/another-essay</link>
    <pubDate>Thu, 8 Oct 2026 14:07:06 GMT</pubDate>
  </item>
  <item>
    <title>An older essay</title>
    <description>This should be omitted.</description>
    <link>https://www.r-on-everything.com/p/older-essay</link>
    <pubDate>Thu, 24 Sep 2026 14:07:06 GMT</pubDate>
  </item>
</channel></rss>`

describe('parseFeed', () => {
  test('maps the latest two RSS items into homepage post objects', () => {
    const posts = parseFeed(feed)

    expect(posts).toHaveLength(2)
    expect(posts[0]).toMatchObject({
      id: 'https://www.r-on-everything.com/p/kindness',
      slug: 'kindness',
      link: 'https://www.r-on-everything.com/p/kindness',
      redirectToSubstack: true,
      title: { rendered: 'Would You Be More Kind?' },
      excerpt: { rendered: 'An essay about kindness & empathy.' }
    })
    expect(posts[1].slug).toBe('another-essay')
    expect(posts.map(post => post.date)).toEqual([
      '2026-10-22T14:04:33.000Z',
      '2026-10-08T14:07:06.000Z'
    ])
  })

  test('honors a custom result limit', () => {
    expect(parseFeed(feed, 1)).toHaveLength(1)
  })
})

describe('GET /api/latest-posts', () => {
  afterEach(() => vi.unstubAllGlobals())

  const response = () => ({ statusCode: 200, setHeader: vi.fn(), end: vi.fn() })

  test('returns the two latest posts as cacheable JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, text: async () => feed }))
    const res = response()
    await handler({}, res)

    expect(fetch).toHaveBeenCalledWith('https://www.r-on-everything.com/feed')
    expect(res.statusCode).toBe(200)
    expect(res.setHeader).toHaveBeenCalledWith('Content-Type', 'application/json; charset=utf-8')
    expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    expect(JSON.parse(res.end.mock.calls[0][0])).toEqual(parseFeed(feed))
  })

  test('returns a generic error without caching an upstream failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }))
    const res = response()
    await handler({}, res)

    expect(res.statusCode).toBe(502)
    expect(res.setHeader).not.toHaveBeenCalledWith('Cache-Control', expect.anything())
    expect(JSON.parse(res.end.mock.calls[0][0])).toEqual({ error: 'Unable to load feed' })
  })
})

describe('Substack essay selection', () => {
  const item = (slug, fields = '') => `<item>
    <link>https://www.r-on-everything.com/p/${slug}?ref=home&amp;source=rss</link>
    <pubDate>Thu, 17 Dec 2026 15:04:27 GMT</pubDate>
    <title>${slug}</title>${fields}
  </item>`
  const article = html => `<content:encoded><![CDATA[${html}]]></content:encoded>`
  const episode = id => `<a href="https://pnc.st/s/r-on-everything/${id}/show">Episode ${id}</a>`
  const rss = (...items) => `<rss><channel>${items.join('')}</channel></rss>`

  test('uses the share image before embedded images, preserving the escaped URLs and plain text', () => {
    const [post] = parseFeed(rss(item('essay', `
      <guid isPermaLink="false">post-42</guid>
      <description><![CDATA[We&#8217;re <em>here</em> &amp; now]]></description>
      <enclosure type="image/jpeg" length="0" url="https://substackcdn.com/cover.jpg?w=1200&amp;fit=scale"/>
      ${article('<img src="https://substackcdn.com/inline.jpg">')}`)))
    expect(post).toMatchObject({
      id: 'post-42', slug: 'essay', link: 'https://www.r-on-everything.com/p/essay?ref=home&source=rss',
      image: 'https://substackcdn.com/cover.jpg?w=1200&fit=scale',
      excerpt: { rendered: 'We’re here & now' }
    })
  })

  test('falls back to RSS media or an inline lead, skipping tracking pixels and unsafe sources', () => {
    const posts = parseFeed(rss(
      item('media', '<media:thumbnail url="https://substackcdn.com/thumb.png" />'),
      item('inline', article('<img width="1" src="https://example.com/pixel"><img src="https://substackcdn.com/lead.png">')),
      item('text', article('<img src="javascript:bad()">'))
    ), 3)
    expect(posts.map(p => p.image)).toEqual(['https://substackcdn.com/thumb.png', 'https://substackcdn.com/lead.png', null])
  })

  test('filters announcements, audio and digests before limiting, keeping essays that cite the show', () => {
    const posts = parseFeed(rss(
      item('new', '<description>A new episode about distribution.</description>'),
      item('listen', article('<a href="https://pnc.st/s/r-on-everything/123/title">Listen on your preferred podcast app</a>')),
      item('audio', '<enclosure url="https://example.com/show.mp3" type="audio/mpeg"/>'),
      item('roundup', article('Recent episodes' + episode(11) + episode(12))),
      item('digest', '<description>January and February podcast digest</description>'),
      item('writing', article('I learned this while producing ' + episode(8))),
      item('another-essay'),
      item('older')
    ))
    expect(posts.map(post => post.slug)).toEqual(['writing', 'another-essay'])
  })

  test('a malformed entry cannot hide the next essay', () => {
    const posts = parseFeed(rss(item('bad').replace('https:', 'javascript:'), '<item><title>Missing date</title></item>', item('ok')))
    expect(posts.map(post => post.slug)).toEqual(['ok'])
  })
})
