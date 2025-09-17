import React from 'react'

import { useLoaderData } from 'react-router-dom'

function Github() {
  const data = useLoaderData()
    //const[data, setData] = React.useState([])
    //useEffect(() => {
    //    fetch('https://api.github.com/users/kantilal0707/followers')
    //    .then((res) => res.json())
    //    .then((data) => {console.log(data)
    //    setData(data);
    //    }), []})
//
  return (
   <div className='text-center m4 bg-grey-600 text-white p-4 text-3xl'>Github followers:{data.follwers}
     <img src={data.avatar_url} alt="Git picture" width={300}/>
   </div>
  )
}

export default Github

export const GithubLoader = async() => {
    const response = await fetch('https://api.github.com/users/kantilal0707/followers')
    return response.json()
};
