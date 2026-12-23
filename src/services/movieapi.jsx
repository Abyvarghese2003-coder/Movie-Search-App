const API_KEY='f28eabc0'
const BASE_URL='https://www.omdbapi.com/'

export const searchMovies=async(title)=>{
    const res=await fetch( `https://www.omdbapi.com/?s=${encodeURIComponent(title)}&apikey=f28eabc0`)
    const data=await res.json()
    return data
}

export const getMovieDetail=async(id)=>
{
    const res=await fetch(`https://www.omdbapi.com/?i=${id}&apikey=f28eabc0`)
    const data=await res.json()
    return data
}