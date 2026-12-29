import React from 'react'

function Footer() {
  return (
    <footer
      className='text-center py-4'
      style={{
        backgroundColor: '#09090b',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        color: '#8f8f96',
        fontSize: '0.875rem',
      }}
    >
      &copy; {new Date().getFullYear()} <strong className='text-white'>MovieFinder</strong>. All
      rights reserved.
    </footer>
  )
}

export default Footer
