import React from 'react'

function GridLayout() {
    
    const rows = 10
    const cols = 10
  return (
    <div className='grid'
    style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`
    }}
    >
      
    </div>
  )
}

export default GridLayout


import './grid.css';
