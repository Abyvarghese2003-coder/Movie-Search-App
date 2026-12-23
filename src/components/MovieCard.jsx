import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { Link } from 'react-router-dom';
import { TbFaceIdError } from 'react-icons/tb';

function MovieCard(props) {
    // function MovieCard({movie})
    const movie=props.movie
  return (
    <div className="h-100">
      <Card sx={{ height:'100%' }}>
      <CardActionArea component={Link} to={`/movie/${movie.imdbID}`} sx={{ height: '100%', textDecoration: 'none', color: 'inherit' }}>
        <CardMedia
          component="img"
          height="320"
          image={movie.Poster !== 'N/A' ? movie.Poster : <TbFaceIdError />}
          alt={movie.Title}
          sx={{objectFit:"cover"}}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {movie.Title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {movie.Year}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
    </div>
  )
}

export default MovieCard