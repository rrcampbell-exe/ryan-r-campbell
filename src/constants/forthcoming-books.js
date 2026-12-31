import { signupTitles } from './reader-signup.js'
import { collectionPath } from './earnit'
import { PUBLICATION } from './site'

// Copy follows the Book Launch metadata documents approved on December 29, 2026.
export const forthcomingAuthor = {
  name: 'Ryan R. Campbell',
  bio: 'Ryan R. Campbell is a technologist and writer whose work explores the relationships among technology, organizations, and human behavior. His professional experience includes software engineering, AI enablement, and helping people and organizations adopt emerging technologies. He writes and hosts R: On Everything, a publication and podcast examining ideas that shape how we live and work.',
}

export const forthcomingBooks = [
  {
    title: signupTitles.ccc,
    advanceReaderKey: 'ccc',
    readerDescription: 'What would change if corporations stopped treating themselves as the center of the universe? I propose ten principles for rethinking what businesses owe the people whose lives they shape.',
    href: '/books/the-cosmically-conscious-corporation',
    companion: {
      href: '/ccc',
      image: '/art/fourth-company.webp',
      imageHeight: 587,
      title: 'Welcome to your new job.',
      description: 'Your colleagues, customers, and neighbors have already been in touch. How will you respond?',
      action: 'Enter The Fourth Company',
    },
    goodreadsUrl: 'https://www.goodreads.com/book/show/271109265-the-cosmically-conscious-corporation',
    status: 'Forthcoming in 2027',
    genre: 'Business & leadership',
    formats: 'Paperback and ebook',
    description: 'What would change if corporations stopped treating themselves as the center of the universe? Through ten principles and a thought experiment following three fictional businesses, The Cosmically Conscious Corporation explores a philosophy of leadership that takes human dignity, interdependence, and the consequences of corporate decisions seriously.',
    fullDescription: [
      'A company can turn a profit by making its problems someone else\'s. It takes a cosmically conscious corporation to own the consequences of its success.',
      'A corporation doesn\'t exist apart from the world around it. Its decisions affect employees, customers, communities, and people who may never appear on its balance sheet. Yet the measures businesses use to define success often reveal remarkably little about those consequences.',
      'In The Cosmically Conscious Corporation, technologist Ryan R. Campbell asks what would change if organizations understood themselves as participants in a much larger world rather than the center of one.',
      'Through ten principles and a five-year thought experiment following three fictional robotics manufacturers, Campbell explores how different corporate philosophies shape decisions about work, profit, power, and responsibility. Automation, illness, and supply shortages put those philosophies to the test, revealing the costs of decisions that may look perfectly reasonable from inside the business.',
      'Rather than present an argument against profit or appeal to corporate benevolence, Campbell examines what organizations owe the people whose lives they influence. He asks whose perspectives are missing from important decisions, and how responsibility might extend beyond the boundaries of a company’s immediate interests.',
      'For leaders, managers, and anyone who wants to think more carefully about the institutions that shape our lives, The Cosmically Conscious Corporation offers a different way to understand what it means for a business to succeed.',
    ],
    relatedReading: PUBLICATION + 'p/what-happens-after-we-look-up',
  },
  {
    title: signupTitles.maieip,
    advanceReaderKey: 'maieip',
    readerDescription: 'AI can make us faster without making our work better. I explore how AI shapes the way we think, learn, and work together, with practical advice for deciding when to use it.',
    href: '/books/make-ai-earn-its-place',
    companion: {
      href: collectionPath,
      image: '/art/earn-it.webp',
      imageHeight: 600,
      title: 'Put your judgment to work.',
      description: 'A customer needs an answer. You have an AI summary, the original meeting notes, and a decision to make.',
      action: 'Try the interactive exercises',
    },
    goodreadsUrl: 'https://www.goodreads.com/book/show/271109378-make-ai-earn-its-place',
    status: 'Forthcoming in 2027',
    genre: 'Business & technology',
    formats: 'Paperback and ebook',
    description: 'AI can make us faster without making our work better. Drawing on occupational psychology, research, and firsthand experience, Make AI Earn Its Place explores how AI influences judgment, creativity, communication, and learning—and how to decide when its use actually improves the work.',
    fullDescription: [
      'Good AI doesn\'t guarantee good work.',
      'An AI assistant can help you finish a task faster, produce a more persuasive argument, and still leave you worse off than if you\'d done the work yourself. How do you tell when it\'s helping?',
      'In Make AI Earn Its Place, technologist Ryan R. Campbell explores what happens to our thinking, behavior, relationships, and learning when AI becomes part of the workday.',
      'Drawing on psychological research and experiences from his own work developing software and helping organizations adopt AI, Campbell examines the less visible consequences of working with intelligent tools. Why do we become attached to an AI-generated idea? When does a convincing answer discourage us from checking it? What happens when coworkers rely on AI to interpret one another\'s messages? And what might we stop learning when a tool takes over the work that once gave us practice?',
      'Rather than offering another collection of prompts or promising that AI will transform everything, this book provides practical ways to examine where AI belongs in a workflow, how to preserve independent judgment, and whether the benefits extend beyond the person using it.',
      'The goal isn\'t to use AI more or less. It\'s to make AI earn its place.',
    ],
  },
]
