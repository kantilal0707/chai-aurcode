import React from 'react'
import appwriteService from "../appwrite/conffig" 
import { Link } from 'react-router-dom'

function postcard({ id, title, featuredImage}) {
  return (
    <Link to ={`/post/${id}`}>
        <div className='w-full bg-gray-100 rounded-xl px-4 '>
            <div className='w-full jusify-center mb-4'>
                <img src={appwriteService.getFilePreview (featuredImage)} alt=""  className='rounded-xl'/>
            </div>
            <h2 className='text-xl font-bold'>{title}</h2>
        </div>
    </Link>
  )
}

export default postcard;
