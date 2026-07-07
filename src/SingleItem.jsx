import React, { useState } from 'react'

const SingleItem = ({id, name, completed,removeItem,editItem}) => {
    
  return (
    <div className='single-item'>
      <input type="checkbox" checked={completed} onChange={()=>editItem(id)} />
      <p style={{textDecoration:completed && 'line-through',textTransform:'capitalize'}}>{name}</p>
      <button type='button' className='btn remove-btn' onClick={()=>removeItem(id)}>Remove</button>
    </div>
  )
}

export default SingleItem
