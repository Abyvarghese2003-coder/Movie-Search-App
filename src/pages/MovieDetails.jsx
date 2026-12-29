import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaStar } from 'react-icons/fa'
import { TbFaceIdError } from 'react-icons/tb'
import { Link, useParams } from 'react-router-dom'
import { getMovieDetail } from '../services/movieapi'

function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovieDetails()
  }, [id])

  const fetchMovieDetails = async () => {
    setLoading(true)
    try {
      const data = await getMovieDetail(id)
      if (data.Response === 'True') {
        setMovie(data)
      } else {
        console.log('Error in data response')
      }
    } catch (err) {
      console.log('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className='text-center text-white py-5' style={{ backgroundColor: '#111111', minHeight: '80vh' }}>
        <div className='spinner-border text-warning mt-5' role='status'></div>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#111111', minHeight: '80vh' }}>
      <div className='container py-5'>
        <Link to='/search' className='text-warning text-decoration-none d-inline-flex align-items-center gap-2 mb-4'>
          <FaArrowLeft /> Back to Search
        </Link>

        <div className='row g-5 align-items-start'>
          <div className='col-md-4 text-center'>
            {movie.Poster && movie.Poster !== 'N/A' ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className='img-fluid rounded w-100'
                style={{ maxWidth: '300px', aspectRatio: '2 / 3', objectFit: 'cover' }}
              />
            ) : (
              <div
                className='d-flex align-items-center justify-content-center bg-dark text-white rounded mx-auto'
                style={{ maxWidth: '300px', aspectRatio: '2 / 3' }}
              >
                <TbFaceIdError size={40} />
              </div>
            )}

            <div className='d-flex align-items-center justify-content-center flex-wrap gap-2 text-light mt-3'>
              {movie.Year && movie.Year !== 'N/A' && <span>{movie.Year}</span>}
              {movie.Rated && movie.Rated !== 'N/A' && (
                <>
                  <span>&bull;</span>
                  <span>{movie.Rated}</span>
                </>
              )}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <>
                  <span>&bull;</span>
                  <span>{movie.Runtime}</span>
                </>
              )}
              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <>
                  <span>&bull;</span>
                  <span className='d-inline-flex align-items-center gap-1'>
                    <FaStar className='text-warning' /> {movie.imdbRating}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className='col-md-8 text-white'>
            <h1 className='fw-bold mb-1'>{movie.Title}</h1>

            {movie.Genre && movie.Genre !== 'N/A' && (
              <p className='text-secondary mb-4'>{movie.Genre}</p>
            )}

            {movie.Plot && movie.Plot !== 'N/A' && (
              <div className='mb-4'>
                <h4 className='mb-2'>Plot Summary</h4>
                <p className='text-light mb-0' style={{ lineHeight: '1.6', maxWidth: '65ch' }}>
                  {movie.Plot}
                </p>
              </div>
            )}

            {movie.Ratings && movie.Ratings.length > 0 && (
              <div className='d-flex flex-wrap gap-3 mb-4'>
                {movie.Ratings.map((rating) => (
                  <div
                    key={rating.Source}
                    className='border border-secondary px-3 py-2'
                    style={{ backgroundColor: '#1a1a1a' }}
                  >
                    <div className='small text-secondary'>
                      {rating.Source === 'Internet Movie Database' ? 'IMDb' : rating.Source}
                    </div>
                    <div className='fw-bold text-warning'>{rating.Value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className='mt-4'>
              <h4 className='mb-3'>Details</h4>
              <div className='border-top border-secondary'>
                {movie.Director && movie.Director !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Director</div>
                    <div className='col-sm-9 px-0'>{movie.Director}</div>
                  </div>
                )}

                {movie.Actors && movie.Actors !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Actors</div>
                    <div className='col-sm-9 px-0'>{movie.Actors}</div>
                  </div>
                )}

                {movie.Released && movie.Released !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Released</div>
                    <div className='col-sm-9 px-0'>{movie.Released}</div>
                  </div>
                )}

                {movie.Language && movie.Language !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Language</div>
                    <div className='col-sm-9 px-0'>{movie.Language}</div>
                  </div>
                )}

                {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Box Office</div>
                    <div className='col-sm-9 px-0'>{movie.BoxOffice}</div>
                  </div>
                )}

                {movie.Awards && movie.Awards !== 'N/A' && (
                  <div className='row mx-0 py-2 border-bottom border-secondary'>
                    <div className='col-sm-3 px-0 text-secondary'>Awards</div>
                    <div className='col-sm-9 px-0'>{movie.Awards}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails
