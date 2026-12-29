import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import MovieCard from '../components/MovieCard'
import { toast } from 'react-toastify'
import { searchMovies } from '../services/movieapi'
import backimg from '../assets/Gemini_Generated_Image_99cae1021d397cb0.png'

function Search() {
  const [query, setQuery] = useState('Avengers')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [movies, setMovies] = useState([])

  const quickTags = ['Avengers', 'Batman', 'Inception', 'Interstellar', 'Spider-Man']

  // Load default results when the Search page opens
  useEffect(() => {
    fetchMovies('Avengers')
  }, [])

  const fetchMovies = async (searchText) => {
    if (!searchText.trim()) {
      toast.warning('Enter movie title')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await searchMovies(searchText)
      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error || 'Movie not found')
      }
    } catch (err) {
      setMovies([])
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchMovies(query)
  }

  return (
    <div
      className='min-vh-100'
      style={{
        backgroundImage: `linear-gradient(rgba(5, 5, 5, 0.85), rgba(5, 5, 5, 0.94)), url(${backimg})`,
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
      }}
    >
      <div className='container py-5'>
        <h2 className='text-center text-white fw-bold mb-4'>Search Movies</h2>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className='input-group mb-3 mx-auto'
          style={{ maxWidth: '600px' }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type='text'
            className='form-control bg-dark text-white border-secondary shadow-none'
            placeholder='Enter a movie title'
          />
          <button
            type='submit'
            className='btn btn-warning fw-semibold d-flex align-items-center gap-2 px-4'
          >
            <FaSearch size={14} /> Search
          </button>
        </form>

        {/* Quick Search Buttons */}
        <div className='d-flex flex-wrap justify-content-center gap-2 mb-5'>
          {quickTags.map((tag) => (
            <button
              key={tag}
              type='button'
              className='btn btn-sm btn-outline-light rounded-pill px-3'
              onClick={() => {
                setQuery(tag)
                fetchMovies(tag)
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className='text-center my-5'>
            <div className='spinner-border text-warning' role='status'>
              <span className='visually-hidden'>Searching...</span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && <p className='text-center text-danger fw-semibold my-4'>{error}</p>}

        {/* Movie Grid */}
        {!loading && movies.length > 0 && (
          <div className='row g-4'>
            {movies.map((movie) => (
              <div className='col-12 col-sm-6 col-md-4 col-lg-3' key={movie.imdbID}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
