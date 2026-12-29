import { Route, Routes, useParams } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify'
import Home from './pages/Home'
import Search from './pages/Search'
import MovieDetails from './pages/MovieDetails'
import { useState } from 'react'

function App() {
  return (
    <>
      <div className='min-vh-100 d-flex flex-column' style={{ backgroundColor: '#111111' }}>
        <Header />
        <main className='flex-grow-1 d-flex flex-column'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/search' element={<Search />} />
            <Route path='/movie/:id' element={<MovieDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ToastContainer position='top-center' autoClose={3000} theme='colored' />
    </>
  )
}

export default App
