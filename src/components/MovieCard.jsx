import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import CardActionArea from '@mui/material/CardActionArea'
import { Box, Chip } from '@mui/material'
import { Link } from 'react-router-dom'
import { TbFaceIdError } from 'react-icons/tb'

function MovieCard({ movie }) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A'

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#141417',
        color: '#fff',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: 'rgba(245, 197, 24, 0.7)',
          boxShadow: '0 14px 30px rgba(0, 0, 0, 0.45)',
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/movie/${movie.imdbID}`}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          textDecoration: 'none',
          color: 'inherit',
        }}
      >
        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '2 / 3', overflow: 'hidden' }}>
          {hasPoster ? (
            <CardMedia
              component='img'
              image={movie.Poster}
              alt={movie.Title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : (
            <Box
              sx={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#1f1f24',
                color: '#7a7a85',
                gap: 1,
              }}
            >
              <TbFaceIdError size={44} />
              <Typography variant='caption'>No Poster</Typography>
            </Box>
          )}

          {movie.Type && (
            <Chip
              label={movie.Type.toUpperCase()}
              size='small'
              sx={{
                position: 'absolute',
                top: 10,
                right: 10,
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                backgroundColor: 'rgba(9, 9, 11, 0.82)',
                color: '#f5c518',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(245, 197, 24, 0.35)',
              }}
            />
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, width: '100%', p: 2 }}>
          <Typography
            variant='subtitle1'
            component='div'
            sx={{
              fontWeight: 600,
              lineHeight: 1.3,
              mb: 0.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {movie.Title}
          </Typography>
          <Typography variant='body2' sx={{ color: '#9a9aa3' }}>
            {movie.Year}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default MovieCard
