
import React, {useState, useEffect} from 'react'
import appwriteService from '../appwrite/config';
import { Container, Postcard } from '../compoent';
function home() {
    const [ posts, setPosts] = useState(null),
    useEffect(()=>{
        appwriteService.getPosts().then((posts)=>{
            if(posts){
                setPosts(posts.document)
            }
        },[])
        if (posts.length ===0 ){
            return(
                <div className='w-full py-8 mt-4 text-center'>
                    <Container>
                        <div className='flex flex-wrap'>
                            <div className='p-2 w-full'>
                                <h1 className='text-2xl font-bold hover:text-grey-500'>
                                    Login to read posts
                                </h1>
                            </div>
                        </div>
                    </Container>
                </div>
            )
        }
     
    return(
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                  {posts.map ((post)=>(
                    <div key = {post.$id} className='p-2 w-1/4'>
                        <Postcard post = {posts}/>
                    </div>
                  )

                  )}
                </div>
            </Container>
        </div>
    )
}
)
    
  
}

export default home
