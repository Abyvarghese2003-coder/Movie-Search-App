import React from 'react'
import heroBg from '../assets/global-home-bg-comp.png'
import { RiMovie2AiLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'
import { FaFilm, FaInfoCircle, FaSearch } from 'react-icons/fa'

function Home() {
  return (
    <div>
        <section className='d-flex align-items-center text-white text-center' style={{minHeight:'75vh',backgroundImage:`url(${heroBg})`,backgroundSize:'cover',backgroundPosition:'center'}}> 
       
        <div className='container py-5'>
            <RiMovie2AiLine className='text-warning mb-3' size={44}/>
              <h1 className="display-4 fw-bold mb-3">
            Discover Your Next Movie
          </h1>
           <p className='text-ligh fw-bolder mb-4 mx-auto' style={{maxWidth:"600px",fontSize:"20px"}}>Search any movie by title and explore posters, release years,
            IMDb ratings, and plot summaries in one clean place.</p>
            <Link className='btn fw-bold  d-inline-flex align-items-center gap-2 btn-warning' to={'/search'}><FaSearch className='text-dark' />Start Searching</Link>
        </div>
        
         </section>
               {/* Section 2: How It Works */}
      <section className="text-white text-center py-4" style={{ backgroundColor: '#050505ee' }}>
        <div className="container">
          <h4 className="mb-4 text-center fw-semibold">How It Works</h4>

          <div className="row g-3">
            <div className="col-md-4">
              <FaSearch className="text-warning mb-2" size={24} />
              <h6>1. Search</h6>
              <p className="small text-white-50 mb-0">Enter any movie title.</p>
            </div>

            <div className="col-md-4">
              <FaFilm className="text-warning mb-2" size={24} />
              <h6>2. Browse</h6>
              <p className="small text-white-50 mb-0">Pick a movie from results.</p>
            </div>

            <div className="col-md-4">
              <FaInfoCircle className="text-warning mb-2" size={24} />
              <h6>3. Details</h6>
              <p className="small text-white-50 mb-0">View rating, year, and plot.</p>
            </div>
          </div>
        </div>
      </section>

       
    </div>
  )
}

export default Home