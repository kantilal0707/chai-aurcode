
import { useState ,useEffect} from 'react'
import './App.css'
import { useDispatch } from 'react-redux'
import authService from "./appwrite/auth/auth"
import {login, logout} from "./store/authSlice"
import {Header,Footer} from "./compoent"

function App() {
const [loading, setLoading] = useState(true)
const dispatch = useDispatch()

useEffect (()=>{
  authService.getCurrentUser()
  .then((userData)=>{
    if (userData){
      dispatch(login(userData))
    }
    else{
      dispatch(logout())
    }
  })
  .finally(()=>{
    setLoading(false)
  })
},[])

  return !loading ?(
    <div className='min-h-screen flex flex-wrpa content-between bg-gray-400'>
      <Header/>
      <main>
        
      </main>
      <Footer/>
    </div>
  ):null
}

export default App



