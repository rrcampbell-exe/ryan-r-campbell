import { DomUtils, parseDocument } from 'htmlparser2'
import { consentText, readerFormBase, signupIssue, signupTitles } from '../src/constants/reader-signup.js'

// Public field IDs from Forms → Pre-fill form. No edit/Sheet credentials are used.
const fields = {
  firstName: 'entry.1985979014',
  books: 'entry.531932993',
  source: 'entry.1472344602',
  permission: 'entry.1723829405',
}
const maxSize = 4096

function formAnswers(data) {
  const answers = new URLSearchParams({
    emailAddress: data.email.trim(),
    [fields.firstName]: data.firstName.trim(),
    [fields.permission]: consentText,
  })
  for (const book of data.books) answers.append(fields.books, signupTitles[book])
  if (data.source === 'Other') {
    answers.set(fields.source, '__other_option__')
    answers.set(fields.source + '.other_option_response', data.other.trim())
  } else if (data.source) {
    answers.set(fields.source, data.source)
  }
  return answers
}

// Vercel supplies JSON as req.body. Vite's development middleware supplies a stream.
async function readSignup(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  let raw = ''
  req.setEncoding('utf8')
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > maxSize) return null
  }
  return JSON.parse(raw)
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  const finish = status => {
    res.statusCode = status
    res.end(JSON.stringify({ ok: status === 200 }))
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return finish(405)
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return finish(403)
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') return finish(415)
  if (Number(req.headers['content-length']) > maxSize) return finish(413)

  let data
  try {
    data = await readSignup(req)
  } catch {
    return finish(400)
  }
  if (!data || data.website || JSON.stringify(data).length > maxSize || signupIssue(data)) return finish(400)

  try {
    const response = await fetch(readerFormBase + '/formResponse', {
      method: 'POST',
      body: formAnswers(data),
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    })
    if (!response.ok) return finish(502)
    // A 200 can also be a validation page. Only accept the published confirmation,
    // never matching embedded configuration or a still-open questionnaire.
    const page = parseDocument(await response.text())
    const body = DomUtils.getElementsByTagName('body', page)[0]
    if (!body || DomUtils.getElementsByTagName('form', body).length ||
        !DomUtils.innerText(body).includes('Thanks for reading along!')) return finish(502)
    return finish(200)
  } catch {
    return finish(502)
  }
}
