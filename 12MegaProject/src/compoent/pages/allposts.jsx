import React, {useState, useEffect} from 'react'
import appwriteService from '../../appwrite/conffig';
import { Container, Postcard } from '../../compoent';
function allposts() {
    const [posts, setPosts] = useState([]);
     useEffect (()=>{
     appwriteService.getPosts ([]).then ((posts)=>{
        if (posts){
            setPosts(posts.documents)
        }
    })
  },[])
  return (
    <div className='w-fulll py-8'>
      <Container>
        <div className='flex flex-wrap'>
            {posts.map ((post)=>{
                <div key = {post.$id} className='p-2 w-1/4'>
                    <Postcard post = {post} />
                </div>
            })}
        </div>
      </Container>
    </div>
  )
}

export default allposts
