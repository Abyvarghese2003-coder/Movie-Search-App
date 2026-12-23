import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaSearch, FaStar } from 'react-icons/fa'
import { TbFaceIdError } from 'react-icons/tb'
import { Link, useParams } from 'react-router-dom'
import { getMovieDetail } from '../services/movieapi'

function MovieDetails() {
  
  const {id}=useParams()
  const [movie,setMovie]=useState({})
  
  useEffect(()=>{
    fetchMovieDetails()
  },[id])

   const fetchMovieDetails=async()=>
    {
      
      try
      {
        const data=await getMovieDetail(id)
        if(data.Response=='True')
        {
          setMovie(data)
        }
        else
        {
          console.log("Error in data response");
          
        }
      }
      catch(err)
      {
          console.log('Something went wrong');
          
      }
    } 

  return (
    <div className='container my-5'>
      <Link to={'/search'}><FaArrowLeft className='text-warning'/></Link>
      {/* Body */}
      <div className='row g-4 align-items-start'>
        <div className='col-md-4 text-center' >
          {
            //
          movie.Poster !=='N/A'? <img src={movie.Poster}  alt={movie?.Title}  className='img-fluid rounded shadow text-white' /> 
          :
          <div className='d-flex align-items-center justify-content-center bg-dark text-white rounded' style={{ height: '400px' }}>
            <TbFaceIdError />
          </div>
          }
              <div className='text-center d-flex align-items-center flex-wrap gap-3 text-white mb-3 justify-content-center mt-3'>
              <span>{movie?.Year}</span>
               <span>&bull;</span>
              <span>{movie?.Runtime}</span>
              <span>&bull;</span>
              <span className='badge  text-white align-items-center'>
                <FaStar className='text-warning'/>{movie?.imdbRating}
              </span>
            </div>
        </div>
        

      
      {/* Right sidde */}
      <div className='col-md-8 pt-5 mt-5'>
          <div className='  mx-auto text-center text-white' style={{fontSize:'35px'}}><b>{movie?.Title}</b>
          

            <p className='mb-3 text-white' style={{fontSize:'20px'}}><b>Genre : </b>{movie?.Genre}</p>
            <p className='mb-3 text-white' style={{fontSize:'20px'}}><b>Actors : </b>{movie?.Actors}</p>
            <p className='mb-3 text-white' style={{fontSize:'20px'}}><b>Director : </b>{movie?.Director}</p>
            <h4 className='text-center text-white'>Plot Summary</h4>
            <p className='text-center' style={{fontSize:'20px'}}>{movie?.Plot}</p>

          </div>
      </div>
      </div>
    </div>
  )
}

export default MovieDetails