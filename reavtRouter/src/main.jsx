import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, RouterProvider,Route } from 'react-router-dom'
import Header from './component/header/Header'
import Home from './component/home/Home'
import Footer from './component/footer/Footer'
import Layout from './Layout'
import About from './component/aboutus/AboutUs'
import Contact from './component/contact/Contact'
import User from './component/user/User.jsx'
import GitHub, { GithubLoader }from './component/github/github.jsx'
/*const router = createBrowserRouter([
  
  {
  path: "/",
  element: <Layout/>,
  children: [

    {path: "/", element: <Home/>},
    {path: "/about", element: <About/>},
    {path: "/contact ", element: <Contact/>},
  ]
  }
])
*/
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='home' element={<Home/>}/>
      <Route path='about' element={<About/>}/>
      <Route path='contact' element={<Contact/>}/>
      <Route path='user/:userid' element={<User/>}/>
      <Route 
      loader={async() => {
        return fetch('https://api.github.com/users/kantilal0707/followers')

      }}
      path='github' element={<GitHub/>}
      />
    </Route>
  )
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/> 
  </StrictMode>,
)
