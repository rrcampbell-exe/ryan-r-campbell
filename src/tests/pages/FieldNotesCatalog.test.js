import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'

const entries = import.meta.glob('../../content/field-notes/*.json', { eager: true, import: 'default' })
const required = ['title', 'topic', 'summary', 'exercise', 'format', 'sourceType', 'sourceTitle', 'sourceUrl', 'date']
const allowed = [...required, 'mobileFormat', 'release', 'related']

function checkUrl (value) {
  const url = new URL(value)
  expect(url.protocol).toBe('https:')
  expect(url.username + url.password + url.search + url.hash).toBe('')
  expect(['www.r-on-everything.com', 'r-on-everything.com', 'pnc.st']).toContain(url.hostname)
  expect(url.pathname).toMatch(url.hostname === 'pnc.st' ? /^\/s\/r-on-everything\/[^/]+/ : /^\/p\/[^/]+/)
}

function checkDownload (filename, signature) {
  const file = readFileSync('public/downloads/' + filename)
  expect(file.subarray(0, signature.length).toString('latin1')).toBe(signature)
}

describe('Field Notes catalog', () => {
  test('each entry has its own download paths', () => {
    const names = Object.entries(entries).flatMap(([path, note]) => {
      const slug = path.split('/').pop().slice(0, -5)
      return note.mobileFormat ? [slug, slug + '-mobile'] : [slug]
    })
    expect(names.length).toBeGreaterThan(0)
    expect(new Set(names).size).toBe(names.length)
  })

  for (const [path, note] of Object.entries(entries)) {
    const slug = path.split('/').pop().slice(0, -5)
    test(slug, () => {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      expect(Object.keys(note).filter(key => !allowed.includes(key))).toEqual([])
      for (const key of required) expect(note[key], key).toMatch(/\S/)
      expect(['Podcast', 'Essay']).toContain(note.sourceType)
      expect(new Date(note.date).toISOString().slice(0, 10)).toBe(note.date)
      checkUrl(note.sourceUrl)
      if (note.release !== undefined) {
        expect(note.release).toMatch(/T\d\d:\d\d:\d\d[+-]\d\d:\d\d$/)
        const central = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' })
        expect(central.format(Date.parse(note.release))).toBe(note.date)
      }
      const links = new Set([note.sourceUrl])
      for (const essay of note.related ?? []) {
        expect(Object.keys(essay).sort()).toEqual(['title', 'url'])
        expect(essay.title).toMatch(/\S/)
        checkUrl(essay.url)
        expect(links.has(essay.url)).toBe(false)
        links.add(essay.url)
      }
      checkDownload(slug + '.pdf', '%PDF-')
      checkDownload(slug + '.png', '\x89PNG\r\n\x1a\n')
      if (note.mobileFormat !== undefined) {
        expect(note.mobileFormat).toMatch(/\S/)
        checkDownload(slug + '-mobile.pdf', '%PDF-')
      }
    })
  }
})
