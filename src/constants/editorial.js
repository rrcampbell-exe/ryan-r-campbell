import { PUBLICATION } from './site'

// Use the episode artwork only for its matching essay. New essays keep their
// own Substack image unless an illustration has been selected here.
const covers = 'https://storage.pinecast.net/podcasts/cc6f9b4c-c9af-457c-88a0-78a1e07b2fbc/covers/'
const friendship = covers + '81702cd5-b991-4e99-8b75-3d90e429d063/2026-12-24_ROE-010_Friendship_Episode-Art.jpg'
const web = covers + '544155a5-f623-4ac0-b139-7cdae351c52d/2026-12-10_ROE-009_Democratized-Web_Episode-Art.jpg'
const reviewSlug = 'when-humans-enter-the-process-later'

export const reviewEssay = {
  label: 'Related essay',
  title: 'When Humans Enter the Process Later',
  description: 'How much say do you have in a decision if you’re only asked to approve it?',
  href: PUBLICATION + 'p/' + reviewSlug,
  image: '/art/human-review.webp',
  imageHeight: 596,
  action: 'Read the essay',
}

export const essayArtwork = new Map([
  ['how-do-you-turn-someone-you-know', { image: friendship, square: true }],
  ['was-democratizing-the-web-a-mistake', { image: web, square: true }],
  [reviewSlug, { image: reviewEssay.image }],
])

export const featuredEpisodes = [
  {
    title: 'Why People Resist Change—and What Leaders Keep Getting Wrong',
    image: covers + '80640ac0-b57f-4b3e-9d7a-756ce90ad730/2026-09-17_ROE-003_Why-People-Resist-Change_Episode-Art.jpg',
    href: 'https://pnc.st/s/r-on-everything/8f13ee8d/why-people-resist-change-and-what-leaders-keep-getting-wrong',
  },
  {
    title: 'A Centaur Makes This Podcast',
    image: covers + '82ed015f-dc30-4b2e-9f47-919a99df95ef/2026-10-01_ROE-004_A-Centaur-Makes-This-Podcast_Episode-Art.jpg',
    href: 'https://pnc.st/s/r-on-everything/b2ba8eef/a-centaur-makes-this-podcast',
  },
  {
    title: 'How Do You Turn Someone You Know Into a Friend?',
    image: friendship,
    href: 'https://pnc.st/s/r-on-everything/ccd6e64d/how-do-you-turn-someone-you-know-into-a-friend-',
  },
]
