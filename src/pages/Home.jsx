import React, { useEffect, useState } from 'react'
import heroBg from '../assets/global-home-bg-comp.png'
import { RiMovie2AiLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'
import { FaFilm, FaInfoCircle, FaSearch } from 'react-icons/fa'
import { getMovieDetail } from '../services/movieapi'
import MovieCard from '../components/MovieCard'

function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([])

 
  const featuredIds = [
    'tt1375666', 
    'tt0816692', 
    'tt0468569', 
    'tt4154796', 
    'tt0111161', 
    'tt0133093',
    'tt6751668',
    'tt0109830', 
  ]

  useEffect(() => {
    fetchFeatured()
  }, [])

  const fetchFeatured = async () => {
    try {
      const results = []
      for (let i = 0; i < featuredIds.length; i++) {
        const data = await getMovieDetail(featuredIds[i])
        if (data.Response === 'True') {
          results.push(data)
        }
      }
      setFeaturedMovies(results)
    } catch (err) {
      console.log('Something went wrong')
    }
  }

  return (
    <div style={{ backgroundColor: '#050505' }}>
   
      <section
        className='d-flex align-items-center text-white text-center'
        style={{
          minHeight: '80vh',
          backgroundImage: `linear-gradient(rgba(5, 5, 5, 0.55), rgba(5, 5, 5, 0.85)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className='container py-5'>
          <RiMovie2AiLine className='text-warning mb-3' size={48} />
          <h1 className='display-3 fw-bold mb-3'>Discover Your Next Movie</h1>
          <p
            className='text-light mb-4 mx-auto'
            style={{ maxWidth: '600px', fontSize: '20px', opacity: 0.9 }}
          >
            Search any movie by title and explore posters, release years, IMDb ratings, and plot
            summaries in one clean place.
          </p>
          <Link
            className='btn btn-warning fw-bold d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill'
            to='/search'
          >
            <FaSearch className='text-dark' size={14} /> Start Searching
          </Link>
        </div>
      </section>

   
      <section
        className='text-white text-center py-5'
        style={{
          backgroundColor: '#141414',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className='container py-4'>
          <h2 className='fw-bold mb-3'>Explore Cinema Without the Clutter</h2>
          <p
            className='mx-auto mb-0'
            style={{ maxWidth: '620px', color: '#b3b3b3', fontSize: '18px', lineHeight: 1.7 }}
          >
            Finding what to watch next should be simple. MovieFinder puts posters, ratings, cast
            details, and plots right in front of you—fast, clean, and distraction-free.
          </p>
        </div>
      </section>

    
      <section className='text-white py-5' style={{ backgroundColor: '#0a0a0a' }}>
        <div className='container py-4'>
          <div className='text-center mb-5'>
            <h2 className='fw-bold mb-2'>Featured Picks</h2>
            <p className='mb-0' style={{ color: '#9e9e9e' }}>
              Timeless favorites to get you started.
            </p>
          </div>

          <div className='row g-4'>
            {featuredMovies.map((movie) => (
              <div className='col-12 col-sm-6 col-md-4 col-lg-3' key={movie.imdbID}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        </div>
      </section>

  
      <section
        className='text-white text-center py-5'
        style={{
          backgroundColor: '#141414',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className='container py-4'>
          <h2 className='mb-5 fw-bold'>How It Works</h2>

          <div className='row g-4'>
            <div className='col-md-4'>
              <div
                className='p-4 rounded-3 h-100'
                style={{
                  backgroundColor: '#0d0d0d',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                }}
              >
                <FaSearch className='text-warning mb-3' size={26} />
                <h5 className='fw-semibold'>1. Search</h5>
                <p className='small mb-0' style={{ color: '#b3b3b3' }}>
                  Enter any movie or series title.
                </p>
              </div>
            </div>

            <div className='col-md-4'>
              <div
                className='p-4 rounded-3 h-100'
                style={{
                  backgroundColor: '#0d0d0d',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                }}
              >
                <FaFilm className='text-warning mb-3' size={26} />
                <h5 className='fw-semibold'>2. Browse</h5>
                <p className='small mb-0' style={{ color: '#b3b3b3' }}>
                  Pick a movie from the search results.
                </p>
              </div>
            </div>

            <div className='col-md-4'>
              <div
                className='p-4 rounded-3 h-100'
                style={{
                  backgroundColor: '#0d0d0d',
                  border: '1px solid rgba(255, 255, 255, 0.07)',
                }}
              >
                <FaInfoCircle className='text-warning mb-3' size={26} />
                <h5 className='fw-semibold'>3. Details</h5>
                <p className='small mb-0' style={{ color: '#b3b3b3' }}>
                  View rating, year, cast, and plot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section className='text-white text-center py-5' style={{ backgroundColor: '#050505' }}>
        <div className='container py-4'>
          <h3 className='fw-bold mb-3'>Ready to find your next watch?</h3>
          <p className='mb-4' style={{ color: '#a0a0a0' }}>
            Start searching thousands of movies and shows in seconds.
          </p>
          <Link
            className='btn btn-warning fw-bold d-inline-flex align-items-center gap-2 px-4 py-2 rounded-pill'
            to='/search'
          >
            <FaSearch className='text-dark' size={14} /> Search Movies
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
