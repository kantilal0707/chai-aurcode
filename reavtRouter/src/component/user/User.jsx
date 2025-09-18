import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {userid}= useParams();
  return (
    <div className='bg-grey-600 text-white p-4 h-12 w-full'>User:{userid}</div>
  )
}

export default User
