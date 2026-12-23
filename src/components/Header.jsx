import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { RiMovie2AiLine } from 'react-icons/ri'
import { Link } from 'react-router-dom'


function Header() {
  return (
    <>
     <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{backgroundColor:"#050505"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          <RiMovie2AiLine /> 
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <Link to={'/'} className='text-white text-decoration-none'>MovieFinder</Link>
          </Typography>
           <Link to={'/search'} style={{color:"#ffff"}} className='btn text-white d-flex align-items-center gap-2'><FaSearch/> Search</Link>
        </Toolbar>
       
      </AppBar>
    </Box>
    </>
  )
}

export default Header