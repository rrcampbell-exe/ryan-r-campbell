export const readerFormBase = 'https://docs.google.com/forms/d/e/1FAIpQLSf4z9uC1LqK2ch_VKPTjoo4TIzV7YMuoeuc4gPdChJ50JMLmQ'

export const sources = [
  'Substack', 'LinkedIn', 'Goodreads', 'R: On Everything podcast',
  'Ryan’s website', 'Word of mouth', 'A talk or workshop', 'Other',
]

export const consentText = 'Ryan R. Campbell may email me my selected books and one follow-up per book around publication.'

export const signupTitles = {
  ccc: 'The Cosmically Conscious Corporation',
  maieip: 'Make AI Earn Its Place',
}

// Keep free-text answers to one line and out of spreadsheet formula syntax.
const safeAnswer = (value, limit) => typeof value === 'string' && value.length <= limit &&
  Boolean(value.trim()) && !/^[=+@-]|[\p{Cc}\u2028\u2029]/u.test(value.trim())

export function signupIssue(data) {
  const { books, firstName, email, source, other, consent } = data
  if (!Array.isArray(books) || !books.length || books.length > 2 ||
      new Set(books).size !== books.length || books.some(book => typeof book !== 'string' || !Object.hasOwn(signupTitles, book))) {
    return ['books', 'Choose one or both books.']
  }
  if (!safeAnswer(firstName, 80)) return ['firstName', 'Enter your first name.']
  if (!safeAnswer(email, 254) || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email.trim())) {
    return ['email', 'Enter a valid email address.']
  }
  if (source !== '' && !sources.includes(source)) return ['source', 'Choose a source or leave this blank.']
  if (source === 'Other' && !safeAnswer(other, 160)) return ['other', 'Tell me where you heard about the books or leave the source blank.']
  if (consent !== true) return ['consent', 'Please confirm I may email you the books and follow up.']
  return null
}
