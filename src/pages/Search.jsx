import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import MovieCard from '../components/MovieCard'
import { toast } from 'react-toastify'
import { searchMovies } from '../services/movieapi'
import backimg from '../assets/Gemini_Generated_Image_99cae1021d397cb0.png'

function Search() {

  const [query,setQuery]=useState('')
   const [error,setError]=useState('')
   const [loading,setLoading]=useState(false)
   const [movies,setMovies]=useState([])

   const handleSearch=async(e)=>
   {
    e.preventDefault()
   
  
   if(!query.trim())
   {
    toast.warning("Enter movie title")
    return
   }
    setLoading(true)
   try
   {
    const data=await searchMovies(query)
    if(data.Response=='True')
    {
      setMovies(data.Search)
    }
    else
    {
      setMovies([])
      setError(data.Error||'Movie not found')
    }
   }
   catch(err)
   {
    setError("Something went wrong")
   }
   finally
   {
    setLoading(false)
   }
  }

  return (
    <div className='min-vh-100' style={{backgroundImage:`url(${backimg})`,backgroundPosition: 'center',backgroundAttachment: 'fixed',backgroundSize: 'cover'}} >
      <div className='container  py-5' >
        <h2 className='text-center text-white'>Search Movies</h2>
        <form onSubmit={handleSearch} action="" className='input-group mb-4 mx-auto' style={{maxWidth:'600px'}}>
          <input value={query} onChange={(e)=>setQuery(e.target.value)} type="text" className='form-control' placeholder='Enter a movie title'  />
          <button type='submit' className='btn btn-warning d-flex align-items-center gap-2'><FaSearch size={14}/>Search</button>
        </form>
        {loading && <p className='text-center text-secondary'>Searching</p> }
        {error && <p className='text-center text-danger fw-semibold'>{error}</p> }
  
          <div className='row g-4'>
            {movies.map((movie)=>(
                <div className='col-12 col-sm-6 col-md-4 col-lg-3' key={movie.imdbID}>
                  <MovieCard movie={movie}/>
                </div>
            ))}
          </div>
      </div>
    </div>
  )
}

export default Search