import React from 'react'
import ReactDOM from 'react-dom/client'
import { FieldNotes, GeneralLanding, NotFound, AIEnablement, GeneralAbout, AdvanceReaders, BooksLanding, ForthcomingBookLanding, PodcastLanding, PodcastEpisode, ResumePage, ContactPage, WorkPage } from './pages/index.js'
import { Navigate, BrowserRouter, Routes, Route } from 'react-router-dom'
import LegacyExerciseRedirect from './pages/FridayByNoon/LegacyExerciseRedirect'
import { SubstackRedirect } from './components/index.js'
import { forthcomingBooks } from './constants/forthcoming-books.js'
import { collectionPath, parkOnce, fridayByNoon, sameAsLastTime } from './constants/earnit.js'
import './App.css'
import { ThemeProvider } from './Theme.jsx'

const FourthCompany = React.lazy(() => import('./pages/FourthCompany/FourthCompany'))
const EarnIt = React.lazy(() => import('./pages/EarnIt/EarnIt'))
const FridayByNoon = React.lazy(() => import('./pages/FridayByNoon/FridayByNoon'))
const ParkOnce = React.lazy(() => import('./pages/ParkOnce/ParkOnce'))
const SameAsLastTime = React.lazy(() => import('./pages/SameAsLastTime/SameAsLastTime'))

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<GeneralLanding />} />
          <Route path='/author/*' element={<Navigate to='/books' />} />
          <Route path='/author' element={<BooksLanding />} />
          {forthcomingBooks.filter(book => book.href && book.fullDescription).map(book => (
            <Route key={book.href} path={book.href} element={<ForthcomingBookLanding book={book} />} />
          ))}
          <Route path='/books/*' element={<Navigate to='/books' />} />
          <Route path='/advance-readers' element={<AdvanceReaders />} />
          <Route path='/books' element={<BooksLanding />} />
          <Route path='/ccc' element={
            <React.Suspense fallback={<p role='status'>Opening The Fourth Company…</p>}>
              <FourthCompany />
            </React.Suspense>
          } />
          <Route path='/maieip' element={<LegacyExerciseRedirect />} />
          <Route path='/earn-it' element={<LegacyExerciseRedirect />} />
          <Route path={collectionPath} element={
            <React.Suspense fallback={<p role='status'>Opening the exercises…</p>}>
              <EarnIt />
            </React.Suspense>
          } />
          <Route path={fridayByNoon.path} element={
            <React.Suspense fallback={<p role='status'>Opening the exercise…</p>}>
              <FridayByNoon />
            </React.Suspense>
          } />
          <Route path={parkOnce.path} element={
            <React.Suspense fallback={<p role='status'>Opening the exercise…</p>}>
              <ParkOnce />
            </React.Suspense>
          } />
          <Route path={sameAsLastTime.path} element={
            <React.Suspense fallback={<p role='status'>Opening the exercise…</p>}>
              <SameAsLastTime />
            </React.Suspense>
          } />
          <Route path='/field-notes' element={<FieldNotes />} />
          <Route path='/ai' element={<AIEnablement />} />
          <Route path='/about' element={<GeneralAbout />} />
          <Route path='/resume' element={<ResumePage />} />
          <Route path='/work' element={<WorkPage />} />
          <Route path='/tech' element={<Navigate to='/work#software-and-product' replace />} />
          <Route path='/:year/:month/:day/:slug/amp?' element={<SubstackRedirect />} />
          <Route path='/blog' element={<SubstackRedirect />} />
          <Route path='/blog/:tag?' element={<SubstackRedirect />} />
          <Route path='/podcasts' element={<PodcastLanding />} />
          <Route path='/podcast/:slug/amp?' element={<PodcastEpisode />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
)
