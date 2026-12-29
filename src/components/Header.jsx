import { AppBar, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { RiMovie2AiLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <AppBar
      position='sticky'
      elevation={0}
      sx={{
        backgroundColor: 'rgba(9, 9, 11, 0.9)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <Toolbar className='container'>
        <IconButton
          component={Link}
          to='/'
          size='large'
          edge='start'
          sx={{ color: '#f5c518', mr: 0.5 }}
          aria-label='MovieFinder home'
        >
          <RiMovie2AiLine />
        </IconButton>

        <Typography variant='h6' component='div' sx={{ flexGrow: 1, fontWeight: 700 }}>
          <Link to='/' className='text-white text-decoration-none'>
            Movie<span style={{ color: '#f5c518' }}>Finder</span>
          </Link>
        </Typography>

        <Link
          to='/search'
          className='btn btn-sm btn-warning fw-semibold d-flex align-items-center gap-2 px-3 rounded-pill'
        >
          <FaSearch size={12} /> Search
        </Link>
      </Toolbar>
    </AppBar>
  )
}

export default Header
