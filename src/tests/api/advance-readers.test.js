import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import handler from '../../../api/advance-readers'
import { consentText } from '../../constants/reader-signup'

const signup = { firstName: 'Sam', email: 'sam@example.org', books: ['ccc'], consent: true, source: '' }
const success = '<html><body><div>Thanks for reading along! I’ll email the EPUB and PDF links when your selection is ready.</div></body></html>'
const send = async (data = signup, method = 'POST', headers = {}) => {
  const req = { method, headers: { 'content-type': 'application/json', ...headers }, body: data }
  const res = { setHeader: vi.fn(), end: vi.fn() }
  await handler(req, res)
  expect(res.setHeader).toHaveBeenCalledWith('Cache-Control', 'no-store')
  expect(JSON.parse(res.end.mock.calls[0][0])).toEqual({ ok: res.statusCode === 200 })
  return res.statusCode
}

beforeEach(() => vi.stubGlobal('fetch', vi.fn(async () => new Response(success))))
afterEach(() => vi.unstubAllGlobals())

test('maps the approved question IDs, both titles, permission and a custom source', async () => {
  expect(await send({ ...signup, books: ['ccc', 'maieip'], source: 'Other', other: 'My book club' })).toBe(200)
  const [url, options] = fetch.mock.calls[0]
  expect(url).toMatch(/^https:\/\/docs.google.com\/forms\/d\/e\/[^/]+\/formResponse$/)
  expect(options.method).toBe('POST')
  expect([...options.body]).toEqual([
    ['emailAddress', signup.email], ['entry.1985979014', 'Sam'], ['entry.1723829405', consentText],
    ['entry.531932993', 'The Cosmically Conscious Corporation'],
    ['entry.531932993', 'Make AI Earn Its Place'],
    ['entry.1472344602', '__other_option__'],
    ['entry.1472344602.other_option_response', 'My book club'],
  ])
})

test('omits optional answers and never forwards unknown fields or sensitive values in the URL', async () => {
  expect(await send({ ...signup, extra: 'untrusted' })).toBe(200)
  const [url, { body }] = fetch.mock.calls[0]
  expect(url).not.toContain('?')
  expect(body.has('entry.1472344602')).toBe(false)
  expect(body.has('extra')).toBe(false)
  expect(await send({ ...signup, source: 'Substack', other: 'Old text' })).toBe(200)
  expect(fetch.mock.calls[1][1].body.get('entry.1472344602')).toBe('Substack')
  expect(fetch.mock.calls[1][1].body.has('entry.1472344602.other_option_response')).toBe(false)
})

test('rejects bad requests before forwarding', async () => {
  expect(await send(signup, 'GET')).toBe(405)
  expect(await send(signup, 'POST', { 'content-type': 'text/plain' })).toBe(415)
  expect(await send(signup, 'POST', { 'sec-fetch-site': 'cross-site' })).toBe(403)
  expect(await send(signup, 'POST', { 'content-length': '5000' })).toBe(413)
  expect(await send('bad json')).toBe(400)
  for (const change of [
    { books: [] }, { books: ['ccc', 'ccc'] }, { books: ['toString'] }, { books: ['other'] },
    { firstName: '  ' }, { email: 'not-an-email' }, { firstName: '=1+1' }, { firstName: 'a'.repeat(81) },
    { source: 'Other' }, { source: 'Other', other: ' =1+1' }, { source: 'not listed' },
    { consent: false }, { consent: 'true' }, { website: 'spam' },
  ]) expect(await send({ ...signup, ...change })).toBe(400)
  expect(fetch).not.toHaveBeenCalled()
})

test('never claims success from a closed form, validation error, timeout or script-only match', async () => {
  for (const html of [
    '<body>Closed</body>', '<body><form>Thanks for reading along!</form></body>',
    '<body><script>Thanks for reading along!</script></body>',
  ]) {
    fetch.mockResolvedValueOnce(new Response(html))
    expect(await send()).toBe(502)
  }
  fetch.mockResolvedValueOnce(new Response(success, { status: 503 }))
  expect(await send()).toBe(502)
  fetch.mockRejectedValueOnce(new Error('Timeout'))
  expect(await send()).toBe(502)
})
