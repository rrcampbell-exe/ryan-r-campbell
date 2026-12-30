export const collectionPath = '/earnit'

export const parkOnce = {
  path: collectionPath + '/park-once',
  name: 'Park Once',
  chapter: 'One',
  question: 'How many ideas can you come up with?',
  summary: 'A colleague would appreciate a couple of suggestions for improving the customer experience. You have a week and a few hundred dollars to work with.',
  duration: '3–4 minutes',
}

export const fridayByNoon = {
  path: collectionPath + '/friday-by-noon',
  name: 'Friday by Noon',
  chapter: 'Two',
  question: 'How carefully do you check AI’s work?',
  summary: 'A customer needs an answer. You missed the meeting, but you have an AI-generated summary and the original notes.',
  duration: '3 minutes',
  stages: ['assignment', 'summary', 'notes', 'reply', 'flag', 'follow-up', 'compare', 'return-trip'],
}

export const exercises = [parkOnce, fridayByNoon]
